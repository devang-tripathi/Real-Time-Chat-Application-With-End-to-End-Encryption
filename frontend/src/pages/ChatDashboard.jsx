import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../utils/api';
import { initializeSocket, getSocket, disconnectSocket } from '../utils/socket';
import ChatWindow from '../components/ChatWindow';
import EncryptionBadge from '../components/EncryptionBadge';
import UserAvatar from '../components/UserAvatar';
import SidebarNavigation from '../components/SidebarNavigation';
import ChatBotSection from '../components/ChatBotSection';

const ChatDashboard = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('chat');


  useEffect(() => {
    // Initialize socket connection
    if (token) {
      const socketInstance = initializeSocket(token);
      setSocket(socketInstance);

      // Socket event handlers
      socketInstance.on('connect', () => {
        console.log('Connected to server');
      });

      socketInstance.on('online_users', (onlineUsersList) => {
        setOnlineUsers(onlineUsersList.map(u => u.userId));
      });

      socketInstance.on('user_online', (data) => {
        setOnlineUsers(prev => [...prev, data.userId]);
      });

      socketInstance.on('user_offline', (data) => {
        setOnlineUsers(prev => prev.filter(id => id !== data.userId));
      });

      return () => {
        disconnectSocket();
      };
    }
  }, [token]);

  useEffect(() => {
    // Fetch users
    const fetchUsers = async () => {
      try {
        const response = await usersAPI.getAll();
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserSelect = (selectedUserData) => {
    setSelectedUser(selectedUserData);
  };

  const handleBackToChatList = () => {
    setSelectedUser(null);
  };

  // Filter users based on search
  const filteredUsers = users.filter(userItem =>
    userItem.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    userItem.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your chats...</p>
        </div>
      </div>
    );
  }

  // Handle section changes
  const handleSectionChange = (section) => {
    setActiveSection(section);
    if (section !== 'chat') {
      setSelectedUser(null);
    }
  };

  if (selectedUser && activeSection === 'chat') {
    return (
      <div className="flex h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
        <SidebarNavigation activeSection={activeSection} onSectionChange={handleSectionChange} />
        <ChatWindow
          selectedUser={selectedUser}
          socket={socket}
          onBack={handleBackToChatList}
          currentUser={user}
        />
      </div>
    );
  }

  if (activeSection === 'chatbot') {
    return (
      <div className="flex h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
        <SidebarNavigation activeSection={activeSection} onSectionChange={handleSectionChange} />
        <div className="flex-1">
          <ChatBotSection />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden">
      {/* Sidebar Navigation */}
      <SidebarNavigation activeSection={activeSection} onSectionChange={handleSectionChange} />
      
      {/* Main Sidebar */}
      <div className="w-96 bg-white border-r border-gray-200 flex flex-col shadow-xl">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-xl blur"></div>
                <div className="relative w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🔒</span>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-black">
                  {activeSection === 'contacts' ? 'Contacts' : 
                   activeSection === 'groups' ? 'Groups' : 'E2EE Chat'}
                </h1>
                <p className="text-xs text-blue-100">Secure Messaging</p>
              </div>
            </div>
            <EncryptionBadge />
          </div>

          {/* Search Bar */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/30 transition-all"
            />
          </div>
        </div>

        {/* User Profile Section */}
        {activeSection === 'chat' && (
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex items-center space-x-3">
              <UserAvatar 
                user={user} 
                size="lg"
                className="ring-2 ring-blue-500 ring-offset-2"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 truncate">{user?.username}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users List */}
        {activeSection === 'chat' && (
          <div className="flex-1 overflow-y-auto">
            <div className="p-3">
              <div className="flex items-center justify-between px-3 py-2 mb-2">
                <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                  Contacts
                </h2>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {filteredUsers.length}
                </span>
              </div>
            
            {filteredUsers.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium mb-1">
                  {searchQuery ? 'No contacts found' : 'No contacts yet'}
                </p>
                <p className="text-sm text-gray-400">
                  {searchQuery ? 'Try a different search' : 'Start chatting with other users'}
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {filteredUsers.map((userItem) => {
                  const userId = userItem._id || userItem.id;
                  const isOnline = onlineUsers.includes(userId) || onlineUsers.includes(userId?.toString());
                  return (
                    <div
                      key={userId}
                      onClick={() => handleUserSelect(userItem)}
                      className="group flex items-center space-x-3 p-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 cursor-pointer rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="relative flex-shrink-0">
                        <UserAvatar 
                          user={userItem} 
                          size="md"
                          className="group-hover:ring-2 group-hover:ring-blue-400 transition-all"
                        />
                        {isOnline && (
                          <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-3 border-white rounded-full shadow-lg animate-pulse"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                            {userItem.username}
                          </p>
                          {isOnline && (
                            <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full">
                              Online
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-0.5">
                          {isOnline ? 'Active now' : 'Offline'}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        )}

        {/* Groups Section */}
        {activeSection === 'groups' && (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Groups Coming Soon</h3>
              <p className="text-gray-500">Create and manage group chats with multiple users</p>
            </div>
          </div>
        )}

        {/* Contacts Section */}
        {activeSection === 'contacts' && (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-2">
              {filteredUsers.map((userItem) => {
                const userId = userItem._id || userItem.id;
                const isOnline = onlineUsers.includes(userId) || onlineUsers.includes(userId?.toString());
                return (
                  <div
                    key={userId}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    <div className="relative">
                      <UserAvatar user={userItem} size="md" />
                      {isOnline && (
                        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-3 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{userItem.username}</p>
                      <p className="text-xs text-gray-500 truncate">{userItem.email}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area - Empty State */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="relative text-center z-10">
          <div className="mb-8">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-6xl">💬</span>
              </div>
            </div>
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-3">
            Welcome to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">E2EE Chat</span>
          </h2>
          <p className="text-xl text-gray-600 mb-2 max-w-md mx-auto">
            Select a contact from the sidebar to start a secure conversation
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mt-4">
            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="font-medium">All messages are end-to-end encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatDashboard;
