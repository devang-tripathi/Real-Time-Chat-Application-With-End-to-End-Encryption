import express from 'express';
import Message from '../models/Message.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get messages between two users
router.get('/:userId', authenticate, async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: currentUserId, receiverId: userId },
        { senderId: userId, receiverId: currentUserId }
      ]
    })
    .sort({ timestamp: 1 })
    .limit(100);

    res.json(messages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Store message (optional, for message history)
router.post('/', authenticate, async (req, res) => {
  try {
    const { receiverId, encryptedText, iv } = req.body;

    if (!receiverId || !encryptedText || !iv) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const message = new Message({
      senderId: req.user._id,
      receiverId,
      encryptedText,
      iv
    });

    await message.save();

    res.status(201).json({ message: 'Message stored successfully', messageId: message._id });
  } catch (error) {
    console.error('Store message error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update message status
router.put('/:messageId/status', authenticate, async (req, res) => {
  try {
    const { messageId } = req.params;
    const { status } = req.body;

    const message = await Message.findById(messageId);

    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Only receiver can update status to 'read'
    if (status === 'read' && message.receiverId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    message.status = status;
    await message.save();

    res.json({ message: 'Status updated successfully' });
  } catch (error) {
    console.error('Update message status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

