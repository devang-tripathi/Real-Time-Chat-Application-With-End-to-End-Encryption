import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    console.log('Registration request received:', {
      username: req.body.username,
      email: req.body.email,
      hasPassword: !!req.body.password,
      hasPublicKey: !!req.body.publicKey,
      publicKeyLength: req.body.publicKey?.length
    });

    const { username, email, password, publicKey } = req.body;

    // Validate required fields
    if (!username || !email || !password || !publicKey) {
      console.log('Missing fields:', { 
        username: !!username, 
        email: !!email, 
        password: !!password, 
        publicKey: !!publicKey 
      });
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Validate public key format (should be base64 string)
    if (typeof publicKey !== 'string' || publicKey.length < 10) {
      return res.status(400).json({ message: 'Invalid public key format' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [{ email: email.toLowerCase() }, { username: username.trim() }] 
    });

    if (existingUser) {
      if (existingUser.email.toLowerCase() === email.toLowerCase()) {
        return res.status(400).json({ message: 'Email already exists' });
      }
      if (existingUser.username === username.trim()) {
        return res.status(400).json({ message: 'Username already exists' });
      }
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      username: username.trim(),
      email: email.toLowerCase().trim(),
      passwordHash,
      publicKey: publicKey.trim()
    });

    await user.save();
    console.log('User created successfully:', user._id);

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production';
    if (!process.env.JWT_SECRET) {
      console.warn('⚠️  WARNING: JWT_SECRET not set in environment. Using fallback secret. This is insecure for production!');
    }
    
    const token = jwt.sign(
      { userId: user._id },
      jwtSecret,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id.toString(),
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        publicKey: user.publicKey,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      code: error.code,
      keyPattern: error.keyPattern,
      keyValue: error.keyValue
    });
    
    // Handle specific MongoDB errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({ message: `${field} already exists` });
    }
    
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    console.log('Login request received:', {
      email: req.body.email,
      hasPassword: !!req.body.password
    });

    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      console.log('Missing credentials');
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user with case-insensitive email
    // User model has lowercase: true, but we query with lowercase to be safe
    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      console.log('User not found for email:', email.toLowerCase().trim());
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('User found:', user._id.toString());

    // Check password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      console.log('Invalid password for user:', user._id.toString());
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    console.log('Password validated successfully');

    // Update last seen and online status
    user.lastSeen = new Date();
    user.isOnline = true;
    await user.save();

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production';
    if (!process.env.JWT_SECRET) {
      console.warn('⚠️  WARNING: JWT_SECRET not set in environment. Using fallback secret. This is insecure for production!');
    }
    
    const token = jwt.sign(
      { userId: user._id },
      jwtSecret,
      { expiresIn: '7d' }
    );

    console.log('Token generated successfully');

    // Create session (non-blocking - login should succeed even if session creation fails)
    // Wrap in try-catch and don't await - let it run in background
    (async () => {
      try {
        const Session = (await import('../models/Session.js')).default;
        const userAgent = req.headers['user-agent'] || 'Unknown';
        const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
        
        // Parse IP address if it's an array
        let parsedIp = ipAddress;
        if (Array.isArray(ipAddress)) {
          parsedIp = ipAddress[0];
        } else if (typeof ipAddress === 'string' && ipAddress.includes(',')) {
          parsedIp = ipAddress.split(',')[0].trim();
        }

        const session = new Session({
          userId: user._id,
          token,
          deviceInfo: {
            userAgent,
            platform: userAgent.includes('Windows') ? 'Windows' : 
                     userAgent.includes('Mac') ? 'Mac' : 
                     userAgent.includes('Linux') ? 'Linux' : 
                     userAgent.includes('Android') ? 'Android' : 
                     userAgent.includes('iOS') ? 'iOS' : 'Unknown',
            browser: userAgent.includes('Chrome') ? 'Chrome' : 
                    userAgent.includes('Firefox') ? 'Firefox' : 
                    userAgent.includes('Safari') ? 'Safari' : 
                    userAgent.includes('Edge') ? 'Edge' : 'Unknown'
          },
          ipAddress: parsedIp
        });
        
        await session.save();
        console.log('Session created successfully');
      } catch (sessionError) {
        console.error('Error creating session (non-critical, login continues):', sessionError.message);
        console.error('Session error stack:', sessionError.stack);
        // This is intentionally non-blocking - login should succeed regardless
      }
    })().catch(err => {
      console.error('Unhandled session creation error (non-critical):', err.message);
    });

    console.log('Login successful for user:', user._id.toString());

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id.toString(),
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        publicKey: user.publicKey,
        profilePicture: user.profilePicture || null,
        status: user.status || 'Hey there! I am using E2EE Chat',
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    console.error('Error stack:', error.stack);
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      code: error.code
    });
    
    // Return more specific error messages
    if (error.name === 'JsonWebTokenError') {
      return res.status(500).json({ message: 'Token generation failed. Please try again.' });
    }
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Invalid input data' });
    }
    
    res.status(500).json({ 
      message: 'Login failed. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Change Password
router.put('/change-password', async (req, res) => {
  try {
    console.log('Change password request received');
    
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      console.log('Change password: No token provided');
      return res.status(401).json({ message: 'Authentication required. Please log in again.' });
    }

    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production';
    
    let decoded;
    try {
      decoded = jwt.verify(token, jwtSecret);
    } catch (jwtError) {
      console.error('Change password: JWT verification failed:', jwtError.message);
      return res.status(401).json({ message: 'Invalid or expired token. Please log in again.' });
    }

    const user = await User.findById(decoded.userId);

    if (!user) {
      console.log('Change password: User not found for ID:', decoded.userId);
      return res.status(404).json({ message: 'User not found' });
    }

    console.log('Change password: User found:', user._id.toString());

    const { currentPassword, newPassword } = req.body;

    // Validate input
    if (!currentPassword || !newPassword) {
      console.log('Change password: Missing required fields');
      return res.status(400).json({ message: 'Current password and new password are required' });
    }

    // Trim passwords
    const trimmedCurrentPassword = currentPassword.trim();
    const trimmedNewPassword = newPassword.trim();

    // Validate new password length
    if (trimmedNewPassword.length < 6) {
      console.log('Change password: New password too short');
      return res.status(400).json({ message: 'New password must be at least 6 characters long' });
    }

    // Check if new password is same as current password
    if (trimmedCurrentPassword === trimmedNewPassword) {
      console.log('Change password: New password is same as current password');
      return res.status(400).json({ message: 'New password must be different from current password' });
    }

    // Verify current password
    console.log('Change password: Verifying current password');
    const isPasswordValid = await user.comparePassword(trimmedCurrentPassword);
    
    if (!isPasswordValid) {
      console.log('Change password: Current password is incorrect');
      return res.status(401).json({ message: 'Current password is incorrect' });
    }

    console.log('Change password: Current password verified');

    // Hash new password
    console.log('Change password: Hashing new password');
    const passwordHash = await bcrypt.hash(trimmedNewPassword, 10);
    
    // Update password
    user.passwordHash = passwordHash;
    await user.save();

    console.log('Change password: Password changed successfully for user:', user._id.toString());

    res.json({ 
      message: 'Password changed successfully',
      success: true
    });
  } catch (error) {
    console.error('Change password error:', error);
    console.error('Error stack:', error.stack);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      code: error.code
    });
    
    // Handle specific error types
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token. Please log in again.' });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired. Please log in again.' });
    }
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error: ' + error.message });
    }
    
    // Generic error response
    res.status(500).json({ 
      message: 'Failed to change password. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

export default router;

