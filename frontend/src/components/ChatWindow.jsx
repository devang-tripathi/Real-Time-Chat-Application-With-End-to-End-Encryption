import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { getPrivateKey, deriveSharedSecret, storeSharedSecret, getSharedSecret, encryptMessage, decryptMessage } from '../utils/encryption';
import MessageInput from './MessageInput';
import UserAvatar from './UserAvatar';

const ChatWindow = ({ selectedUser, socket, onBack, currentUser }) => {
  const [messages, setMessages] = useState([]);
  const [sharedSecret, setSharedSecret] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    // Initialize shared secret for this chat
    const initializeChat = async () => {
      try {
        const currentUserId = currentUser.id || currentUser._id;
        const selectedUserId = selectedUser._id || selectedUser.id;
        const chatId = [currentUserId, selectedUserId].sort().join('_');
        let secret = getSharedSecret(chatId);

        if (!secret) {
          // Derive shared secret from keys
          const myPrivateKey = await getPrivateKey(currentUserId);
          const theirPublicKey = selectedUser.publicKey;

          if (myPrivateKey && theirPublicKey) {
            secret = deriveSharedSecret(myPrivateKey, theirPublicKey);
            storeSharedSecret(chatId, secret);
          } else {
            console.error('Missing keys for encryption');
            setLoading(false);
            return;
          }
        }

        setSharedSecret(secret);
        setLoading(false);
      } catch (error) {
        console.error('Error initializing chat:', error);
        setLoading(false);
      }
    };

    initializeChat();
  }, [selectedUser, currentUser]);

  useEffect(() => {
    if (!socket || !sharedSecret) return;

    // Receive message
    const handleReceiveMessage = (data) => {
      try {
        const decryptedText = decryptMessage(
          { encryptedText: data.encryptedText, iv: data.iv },
          sharedSecret
        );

        const newMessage = {
          id: data.messageId,
          senderId: data.senderId,
          senderUsername: data.senderUsername,
          text: decryptedText,
          timestamp: new Date(data.timestamp),
          status: data.status,
          isOwn: false
        };

        setMessages(prev => [...prev, newMessage]);

        // Mark as read
        if (socket) {
          socket.emit('message_read', { messageId: data.messageId });
        }
      } catch (error) {
        console.error('Error decrypting message:', error);
      }
    };

    // Typing indicator
    const handleTyping = (data) => {
      const selectedUserId = selectedUser._id || selectedUser.id;
      if (data.userId !== selectedUserId && data.userId?.toString() !== selectedUserId?.toString()) return;

      setTypingUser(data.username);
      setIsTyping(data.isTyping);

      if (data.isTyping) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = setTimeout(() => {
          setIsTyping(false);
          setTypingUser(null);
        }, 3000);
      }
    };

    // Message status updates
    const handleMessageDelivered = (data) => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === data.messageId ? { ...msg, status: 'delivered' } : msg
        )
      );
    };

    const handleMessageRead = (data) => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === data.messageId ? { ...msg, status: 'read' } : msg
        )
      );
    };

    socket.on('receive_message', handleReceiveMessage);
    socket.on('user_typing', handleTyping);
    socket.on('message_delivered', handleMessageDelivered);
    socket.on('message_read_receipt', handleMessageRead);

    return () => {
      socket.off('receive_message', handleReceiveMessage);
      socket.off('user_typing', handleTyping);
      socket.off('message_delivered', handleMessageDelivered);
      socket.off('message_read_receipt', handleMessageRead);
    };
  }, [socket, sharedSecret, selectedUser]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (text) => {
    if (!socket || !sharedSecret || !text.trim()) return;

    try {
      const encrypted = encryptMessage(text, sharedSecret);
      const messageId = Date.now().toString();
      const currentUserId = currentUser.id || currentUser._id;
      const selectedUserId = selectedUser._id || selectedUser.id;

      const newMessage = {
        id: messageId,
        senderId: currentUserId,
        text,
        timestamp: new Date(),
        status: 'sent',
        isOwn: true
      };

      setMessages(prev => [...prev, newMessage]);

      socket.emit('send_message', {
        receiverId: selectedUserId,
        encryptedText: encrypted.encryptedText,
        iv: encrypted.iv,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleTyping = (isTyping) => {
    if (!socket) return;

    const selectedUserId = selectedUser._id || selectedUser.id;
    socket.emit('typing', {
      receiverId: selectedUserId,
      isTyping
    });
  };

  const formatTime = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (d.toDateString() === now.toDateString()) {
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const formatMessageTime = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Initializing secure chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Chat Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <UserAvatar user={selectedUser} size="md" />
            <div>
              <h2 className="font-bold text-gray-900 text-lg">{selectedUser.username}</h2>
              <p className="text-sm text-gray-500 flex items-center space-x-2">
                {isTyping && typingUser ? (
                  <>
                    <span className="flex items-center space-x-1">
                      <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                      <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                    </span>
                    <span>{typingUser} is typing...</span>
                  </>
                ) : (
                  <>
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Active now</span>
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-gray-50 to-white"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.03) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 119, 198, 0.03) 0%, transparent 50%)' }}
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-gray-500 font-medium">No messages yet</p>
              <p className="text-sm text-gray-400 mt-1">Start the conversation!</p>
            </div>
          ) : (
            messages.map((message, index) => {
              const showAvatar = !message.isOwn && (
                index === 0 || 
                messages[index - 1].isOwn || 
                messages[index - 1].senderId !== message.senderId
              );
              
              const showTime = index === 0 || 
                new Date(message.timestamp) - new Date(messages[index - 1].timestamp) > 300000; // 5 minutes

              return (
                <React.Fragment key={message.id}>
                  {showTime && (
                    <div className="flex justify-center my-4">
                      <div className="bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs text-gray-500 font-medium shadow-sm">
                        {formatTime(message.timestamp)}
                      </div>
                    </div>
                  )}
                  <div
                    className={`flex items-end space-x-2 group ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    {!message.isOwn && (
                      <div className="flex-shrink-0">
                        {showAvatar ? (
                          <UserAvatar user={{ username: message.senderUsername }} size="sm" />
                        ) : (
                          <div className="w-8 h-8"></div>
                        )}
                      </div>
                    )}
                    <div className={`flex flex-col ${message.isOwn ? 'items-end' : 'items-start'} max-w-[70%] lg:max-w-md`}>
                      {!message.isOwn && showAvatar && (
                        <span className="text-xs text-gray-500 mb-1 px-2 font-medium">
                          {message.senderUsername}
                        </span>
                      )}
                      <div
                        className={`relative px-4 py-3 rounded-2xl shadow-sm transition-all group-hover:shadow-md ${
                          message.isOwn
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-md'
                            : 'bg-white text-gray-900 border border-gray-200 rounded-bl-md'
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                          {message.text}
                        </p>
                        <div className={`flex items-center justify-end mt-2 space-x-2 ${
                          message.isOwn ? 'text-blue-100' : 'text-gray-400'
                        }`}>
                          <span className="text-xs">{formatMessageTime(message.timestamp)}</span>
                          {message.isOwn && (
                            <span className="text-xs">
                              {message.status === 'read' ? (
                                <span className="text-blue-300">✓✓</span>
                              ) : message.status === 'delivered' ? (
                                <span>✓✓</span>
                              ) : (
                                <span>✓</span>
                              )}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {message.isOwn && (
                      <div className="flex-shrink-0">
                        <UserAvatar user={currentUser} size="sm" />
                      </div>
                    )}
                  </div>
                </React.Fragment>
              );
            })
          )}
          {isTyping && typingUser && (
            <div className="flex items-end space-x-2">
              <UserAvatar user={{ username: typingUser }} size="sm" />
              <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <MessageInput
        onSendMessage={handleSendMessage}
        onTyping={handleTyping}
      />
    </div>
  );
};

export default ChatWindow;
