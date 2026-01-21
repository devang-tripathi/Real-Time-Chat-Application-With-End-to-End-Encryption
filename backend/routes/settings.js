import express from 'express';
import User from '../models/User.js';
import Session from '../models/Session.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get user settings
router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('settings twoFactorEnabled blockedUsers');
    res.json({
      settings: user.settings || {},
      twoFactorEnabled: user.twoFactorEnabled || false,
      blockedUsers: user.blockedUsers || []
    });
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update settings
router.put('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { settings } = req.body;

    if (settings) {
      user.settings = {
        ...user.settings,
        ...settings
      };
    }

    await user.save();

    res.json({
      message: 'Settings updated successfully',
      settings: user.settings
    });
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Toggle Two-Factor Authentication
router.put('/two-factor', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { enabled } = req.body;

    user.twoFactorEnabled = enabled === true;
    
    if (enabled && !user.twoFactorSecret) {
      // In a real app, you would generate a TOTP secret here
      // For now, we'll just set a placeholder
      user.twoFactorSecret = 'placeholder-secret';
    }

    await user.save();

    res.json({
      message: `Two-factor authentication ${enabled ? 'enabled' : 'disabled'}`,
      twoFactorEnabled: user.twoFactorEnabled
    });
  } catch (error) {
    console.error('Toggle 2FA error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get active sessions
router.get('/sessions', authenticate, async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    const sessions = await Session.find({
      userId: req.user._id,
      isActive: true
    }).sort({ lastActivity: -1 });

    const sessionsList = sessions.map(session => ({
      id: session._id.toString(),
      deviceInfo: session.deviceInfo,
      ipAddress: session.ipAddress,
      lastActivity: session.lastActivity,
      createdAt: session.createdAt,
      isCurrent: session.token === token
    }));

    res.json({ sessions: sessionsList });
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Revoke session
router.delete('/sessions/:sessionId', authenticate, async (req, res) => {
  try {
    const session = await Session.findOne({
      _id: req.params.sessionId,
      userId: req.user._id
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    session.isActive = false;
    await session.save();

    res.json({ message: 'Session revoked successfully' });
  } catch (error) {
    console.error('Revoke session error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Block user
router.post('/block/:userId', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const blockUserId = req.params.userId;

    if (user._id.toString() === blockUserId) {
      return res.status(400).json({ message: 'Cannot block yourself' });
    }

    if (!user.blockedUsers.includes(blockUserId)) {
      user.blockedUsers.push(blockUserId);
      await user.save();
    }

    res.json({ message: 'User blocked successfully' });
  } catch (error) {
    console.error('Block user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Unblock user
router.delete('/block/:userId', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const blockUserId = req.params.userId;

    user.blockedUsers = user.blockedUsers.filter(
      id => id.toString() !== blockUserId
    );
    await user.save();

    res.json({ message: 'User unblocked successfully' });
  } catch (error) {
    console.error('Unblock user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

