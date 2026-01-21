import express from 'express';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all users (excluding current user)
router.get('/', authenticate, async (req, res) => {
  try {
    const users = await User.find({ 
      _id: { $ne: req.user._id } 
    }).select('username email publicKey isOnline lastSeen profilePicture status');

    // Transform users to include both id and _id
    const transformedUsers = users.map(user => ({
      id: user._id.toString(),
      _id: user._id.toString(),
      username: user.username,
      email: user.email,
      publicKey: user.publicKey,
      isOnline: user.isOnline,
      lastSeen: user.lastSeen,
      profilePicture: user.profilePicture,
      status: user.status
    }));

    res.json(transformedUsers);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user by ID
router.get('/:id', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('username email publicKey isOnline lastSeen profilePicture status');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      id: user._id.toString(),
      _id: user._id.toString(),
      username: user.username,
      email: user.email,
      publicKey: user.publicKey,
      isOnline: user.isOnline,
      lastSeen: user.lastSeen,
      profilePicture: user.profilePicture,
      status: user.status
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update public key
router.put('/public-key', authenticate, async (req, res) => {
  try {
    const { publicKey } = req.body;

    if (!publicKey) {
      return res.status(400).json({ message: 'Public key is required' });
    }

    const user = await User.findById(req.user._id);
    user.publicKey = publicKey;
    await user.save();

    res.json({ message: 'Public key updated successfully', publicKey: user.publicKey });
  } catch (error) {
    console.error('Update public key error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get current user profile
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('username email publicKey isOnline lastSeen profilePicture status createdAt');
    
    // Calculate storage used (approximate - based on messages)
    const Message = (await import('../models/Message.js')).default;
    const messageCount = await Message.countDocuments({
      $or: [
        { senderId: req.user._id },
        { receiverId: req.user._id }
      ]
    });
    
    // Approximate storage: each message is ~500 bytes (encrypted text + metadata)
    // Profile picture if exists: estimate based on base64 length
    let storageUsed = messageCount * 500; // bytes
    if (user.profilePicture) {
      storageUsed += user.profilePicture.length * 0.75; // Base64 to bytes conversion
    }
    storageUsed = Math.round(storageUsed / 1024); // Convert to KB
    
    res.json({
      id: user._id.toString(),
      _id: user._id.toString(),
      username: user.username,
      email: user.email,
      publicKey: user.publicKey,
      isOnline: user.isOnline,
      lastSeen: user.lastSeen,
      profilePicture: user.profilePicture,
      status: user.status,
      createdAt: user.createdAt,
      storageUsed: storageUsed, // in KB
      messageCount: messageCount
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update user profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    console.log('Profile update request received');
    const { username, status, profilePicture } = req.body;
    
    // Log profile picture size if present
    if (profilePicture) {
      console.log(`Profile picture size: ${(profilePicture.length / 1024 / 1024).toFixed(2)} MB (base64)`);
    }
    
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update username if provided
    if (username) {
      // Check if username is already taken by another user
      const existingUser = await User.findOne({ 
        username: username.trim(),
        _id: { $ne: req.user._id }
      });

      if (existingUser) {
        return res.status(400).json({ message: 'Username already exists' });
      }

      // Validate username
      if (username.trim().length < 3 || username.trim().length > 20) {
        return res.status(400).json({ message: 'Username must be between 3 and 20 characters' });
      }

      user.username = username.trim();
    }

    // Update status if provided
    if (status !== undefined) {
      if (status.trim().length > 100) {
        return res.status(400).json({ message: 'Status must be less than 100 characters' });
      }
      user.status = status.trim() || 'Hey there! I am using E2EE Chat';
    }

    // Update profile picture if provided
    if (profilePicture !== undefined) {
      // Validate base64 image if provided
      if (profilePicture && profilePicture.length > 0) {
        // Basic validation - check if it's a data URL
        if (!profilePicture.startsWith('data:image/')) {
          return res.status(400).json({ message: 'Invalid image format' });
        }
        // Check size (max 5MB base64)
        if (profilePicture.length > 7 * 1024 * 1024) { // ~5MB when base64 encoded
          return res.status(400).json({ message: 'Image size too large. Maximum 5MB' });
        }
      }
      user.profilePicture = profilePicture || null;
    }

    await user.save();

    console.log('Profile updated successfully for user:', user._id.toString());

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id.toString(),
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        profilePicture: user.profilePicture,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    console.error('Error stack:', error.stack);
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Provide more specific error messages
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', error: error.message });
    }

    res.status(500).json({ 
      message: 'Server error while updating profile', 
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
});

export default router;

