import User from '../models/User.js';
import Message from '../models/Message.js';
import Session from '../models/Session.js';

// Store active socket connections
const activeUsers = new Map();

export const handleSocketConnection = (socket, io) => {
  const userId = socket.userId.toString();
  const username = socket.username;

  console.log(`User connected: ${username} (${userId})`);

  // Add user to active users
  activeUsers.set(userId, {
    socketId: socket.id,
    username,
    userId
  });

  // Update user online status
  User.findByIdAndUpdate(userId, { isOnline: true, lastSeen: new Date() }).exec();

  // Store session
  const session = new Session({
    userId,
    socketId: socket.id
  });
  session.save();

  // Notify other users that this user is online
  socket.broadcast.emit('user_online', { userId: userId.toString(), username });

  // Send list of online users to the newly connected user
  const onlineUsers = Array.from(activeUsers.values()).map(u => ({
    userId: u.userId.toString(),
    username: u.username
  }));
  socket.emit('online_users', onlineUsers);

  // Handle sending messages
  socket.on('send_message', async (data) => {
    try {
      const { receiverId, encryptedText, iv, timestamp } = data;

      // Store message in database
      const message = new Message({
        senderId: userId,
        receiverId,
        encryptedText,
        iv,
        timestamp: timestamp || new Date(),
        status: 'sent'
      });
      await message.save();

      // Find receiver's socket
      const receiver = activeUsers.get(receiverId.toString()) || activeUsers.get(receiverId);

      if (receiver) {
        // Send to receiver
        io.to(receiver.socketId).emit('receive_message', {
          messageId: message._id.toString(),
          senderId: userId.toString(),
          senderUsername: username,
          encryptedText,
          iv,
          timestamp: message.timestamp,
          status: 'delivered'
        });

        // Update message status to delivered
        message.status = 'delivered';
        await message.save();

        // Notify sender that message was delivered
        socket.emit('message_delivered', {
          messageId: message._id.toString(),
          receiverId: receiverId.toString()
        });
      } else {
        // Receiver is offline, message will be delivered when they come online
        message.status = 'sent';
        await message.save();
      }

      // Notify sender that message was sent
      socket.emit('message_sent', {
        messageId: message._id.toString(),
        receiverId: receiverId.toString()
      });
    } catch (error) {
      console.error('Send message error:', error);
      socket.emit('message_error', { error: 'Failed to send message' });
    }
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    const { receiverId, isTyping } = data;
    const receiver = activeUsers.get(receiverId.toString()) || activeUsers.get(receiverId);

    if (receiver) {
      io.to(receiver.socketId).emit('user_typing', {
        userId: userId.toString(),
        username,
        isTyping
      });
    }
  });

  // Handle message read receipt
  socket.on('message_read', async (data) => {
    try {
      const { messageId } = data;
      const message = await Message.findById(messageId);

      if (message && message.receiverId.toString() === userId) {
        message.status = 'read';
        await message.save();

        // Notify sender
        const sender = activeUsers.get(message.senderId.toString());
        if (sender) {
          io.to(sender.socketId).emit('message_read_receipt', {
            messageId: messageId.toString(),
            receiverId: userId.toString()
          });
        }
      }
    } catch (error) {
      console.error('Message read error:', error);
    }
  });

  // Handle disconnect
  socket.on('disconnect', async () => {
    console.log(`User disconnected: ${username} (${userId})`);

    // Remove from active users
    activeUsers.delete(userId);

    // Update user offline status
    User.findByIdAndUpdate(userId, { 
      isOnline: false, 
      lastSeen: new Date() 
    }).exec();

    // Remove session
    await Session.deleteOne({ socketId: socket.id });

    // Notify other users that this user is offline
    socket.broadcast.emit('user_offline', { userId: userId.toString(), username });
  });
};

