import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { settingsAPI, authAPI, usersAPI } from '../utils/api';
import UserAvatar from '../components/UserAvatar';

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await settingsAPI.getSettings();
      setSettings(response.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const settingsCategories = [
    {
      id: 'account',
      title: 'Account',
      subtitle: 'Security notifications, account info',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
        </svg>
      ),
      color: 'text-blue-600 bg-blue-50',
      items: [
        { id: 'profile', label: 'Profile', description: 'Name, email, profile picture', action: () => navigate('/profile') },
        { id: 'security', label: 'Security', description: 'Password, two-factor authentication', action: () => setActiveSection('security') },
        { id: 'account-info', label: 'Account Information', description: 'Account details and preferences', action: () => setActiveSection('account-info') }
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy',
      subtitle: 'Blocked contacts, disappearing messages',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      color: 'text-green-600 bg-green-50',
      items: [
        { id: 'blocked', label: 'Blocked Contacts', description: 'Manage blocked users', action: () => setActiveSection('blocked') },
        { id: 'disappearing', label: 'Disappearing Messages', description: 'Auto-delete messages after time', action: () => setActiveSection('disappearing') },
        { id: 'read-receipts', label: 'Read Receipts', description: 'Control read receipt visibility', action: () => setActiveSection('read-receipts') },
        { id: 'last-seen', label: 'Last Seen', description: 'Who can see your last seen', action: () => setActiveSection('last-seen') }
      ]
    },
    {
      id: 'chats',
      title: 'Chats',
      subtitle: 'Theme, wallpaper, chat settings',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      color: 'text-purple-600 bg-purple-50',
      items: [
        { id: 'theme', label: 'Theme', description: 'Light, dark, or system default', action: () => setActiveSection('theme') },
        { id: 'wallpaper', label: 'Wallpaper', description: 'Chat background wallpaper', action: () => setActiveSection('wallpaper') },
        { id: 'font-size', label: 'Font Size', description: 'Adjust message font size', action: () => setActiveSection('font-size') },
        { id: 'media', label: 'Media Auto-Download', description: 'Auto-download media settings', action: () => setActiveSection('media') }
      ]
    },
    {
      id: 'notifications',
      title: 'Notifications',
      subtitle: 'Message notifications',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      color: 'text-orange-600 bg-orange-50',
      items: [
        { id: 'message-notifications', label: 'Message Notifications', description: 'Sound, vibration, and popup', action: () => setActiveSection('message-notifications') },
        { id: 'group-notifications', label: 'Group Notifications', description: 'Notifications for group chats', action: () => setActiveSection('group-notifications') },
        { id: 'notification-tone', label: 'Notification Tone', description: 'Choose notification sound', action: () => setActiveSection('notification-tone') }
      ]
    },
    {
      id: 'keyboard',
      title: 'Keyboard Shortcuts',
      subtitle: 'Quick actions',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      color: 'text-indigo-600 bg-indigo-50',
      items: [
        { id: 'shortcuts', label: 'Keyboard Shortcuts', description: 'View all keyboard shortcuts', action: () => setActiveSection('shortcuts') }
      ]
    },
    {
      id: 'help',
      title: 'Help',
      subtitle: 'Help center, contact us, privacy policy',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'text-pink-600 bg-pink-50',
      items: [
        { id: 'help-center', label: 'Help Center', description: 'FAQs and guides', action: () => setActiveSection('help-center') },
        { id: 'contact', label: 'Contact Us', description: 'Get support from our team', action: () => setActiveSection('contact') },
        { id: 'privacy-policy', label: 'Privacy Policy', description: 'Read our privacy policy', action: () => setActiveSection('privacy-policy') },
        { id: 'terms', label: 'Terms of Service', description: 'Terms and conditions', action: () => setActiveSection('terms') },
        { id: 'about', label: 'About', description: 'App version and information', action: () => setActiveSection('about') }
      ]
    }
  ];

  // Filter categories and items based on search
  const filteredCategories = settingsCategories.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.items.length > 0 || category.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'security':
        return <SecuritySettings settings={settings} onUpdate={fetchSettings} />;
      case 'blocked':
        return <BlockedContactsSettings settings={settings} onUpdate={fetchSettings} />;
      case 'disappearing':
        return <DisappearingMessagesSettings settings={settings} onUpdate={fetchSettings} />;
      case 'read-receipts':
        return <ReadReceiptsSettings settings={settings} onUpdate={fetchSettings} />;
      case 'last-seen':
        return <LastSeenSettings settings={settings} onUpdate={fetchSettings} />;
      case 'theme':
        return <ThemeSettings settings={settings} onUpdate={fetchSettings} />;
      case 'wallpaper':
        return <WallpaperSettings />;
      case 'font-size':
        return <FontSizeSettings settings={settings} onUpdate={fetchSettings} />;
      case 'media':
        return <MediaSettings />;
      case 'message-notifications':
        return <MessageNotificationsSettings settings={settings} onUpdate={fetchSettings} />;
      case 'group-notifications':
        return <GroupNotificationsSettings settings={settings} onUpdate={fetchSettings} />;
      case 'notification-tone':
        return <NotificationToneSettings settings={settings} onUpdate={fetchSettings} />;
      case 'shortcuts':
        return <KeyboardShortcutsSettings />;
      case 'help-center':
        return <HelpCenterSettings />;
      case 'contact':
        return <ContactUsSettings />;
      case 'privacy-policy':
        return <PrivacyPolicySettings />;
      case 'terms':
        return <TermsOfServiceSettings />;
      case 'about':
        return <AboutSettings user={user} />;
      case 'account-info':
        return <AccountInfoSettings user={user} />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 dark:border-blue-400 border-t-transparent"></div>
      </div>
    );
  }

  if (activeSection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => setActiveSection(null)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Back to Settings</span>
          </button>
          {renderSectionContent()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/chat')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Back to Chat</span>
          </button>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">Settings</h1>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search settings"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-green-500 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white text-gray-900 placeholder-gray-400 transition-all"
            />
          </div>
        </div>

        {/* User Profile Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6 mb-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <UserAvatar user={user} size="xl" className="ring-4 ring-gray-100 dark:ring-gray-700 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1 truncate">{user?.username || 'User'}</h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{user?.email}</p>
              <button
                onClick={() => navigate('/profile')}
                className="mt-2 text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
              >
                View Profile →
              </button>
            </div>
          </div>
        </div>

        {/* Settings Categories */}
        <div className="space-y-4">
          {filteredCategories.map((category) => (
            <div key={category.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              {category.items.map((item, index) => (
                <div key={item.id}>
                  <button
                    onClick={item.action}
                    className="w-full flex items-center space-x-3 sm:space-x-4 p-4 sm:p-5 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${category.color} flex items-center justify-center`}>
                      {category.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="min-w-0">
                          <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1 truncate">{item.label}</h3>
                          <p className="text-xs sm:text-sm text-gray-500 truncate">{item.description}</p>
                        </div>
                        <svg className="w-5 h-5 text-gray-400 flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                  {index < category.items.length - 1 && <div className="h-px bg-gray-200 mx-5"></div>}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <div className="mt-6">
          <button
            onClick={logout}
            className="w-full bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 font-bold py-3 sm:py-4 px-6 rounded-2xl transition-colors flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Settings Section Components with Full Functionality
const SecuritySettings = ({ settings, onUpdate }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(settings?.twoFactorEnabled || false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Clear any previous errors
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    // Trim passwords
    const trimmedCurrentPassword = currentPassword.trim();
    const trimmedNewPassword = newPassword.trim();
    const trimmedConfirmPassword = confirmPassword.trim();

    // Validate passwords match
    if (trimmedNewPassword !== trimmedConfirmPassword) {
      setError('New passwords do not match');
      setLoading(false);
      return;
    }

    // Validate password length
    if (trimmedNewPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    // Check if new password is same as current
    if (trimmedCurrentPassword === trimmedNewPassword) {
      setError('New password must be different from current password');
      setLoading(false);
      return;
    }

    try {
      console.log('Changing password...');
      const response = await authAPI.changePassword(trimmedCurrentPassword, trimmedNewPassword);
      
      console.log('Password change response:', response.data);
      
      setSuccess('Password changed successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      
      // Close the form after 2 seconds
      setTimeout(() => {
        setShowChangePassword(false);
        setSuccess('');
      }, 2000);
    } catch (error) {
      console.error('Password change error:', error);
      console.error('Error response:', error.response);
      
      // Better error handling
      let errorMessage = 'Failed to change password';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 401) {
        errorMessage = 'Authentication failed. Please log in again.';
      } else if (error.response?.status === 400) {
        errorMessage = error.response.data?.message || 'Invalid request. Please check your inputs.';
      } else if (!error.response) {
        // Network error
        if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
          errorMessage = 'Cannot connect to server. Please make sure the backend server is running.';
        } else {
          errorMessage = `Connection error: ${error.message || 'Unable to connect to server'}`;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle2FA = async (enabled) => {
    try {
      await settingsAPI.toggleTwoFactor(enabled);
      setTwoFactorEnabled(enabled);
      onUpdate();
    } catch (error) {
      console.error('Error toggling 2FA:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6">Security</h2>
      <div className="space-y-4">
        {/* Change Password */}
        <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
          <h3 className="font-bold text-gray-900 mb-2 text-base sm:text-lg">Change Password</h3>
          <p className="text-sm text-gray-500 mb-4 break-words">Update your account password</p>
          
          {!showChangePassword ? (
            <button
              onClick={() => setShowChangePassword(true)}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base"
            >
              Change Password
            </button>
          ) : (
            <form onSubmit={handleChangePassword} className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-red-700 text-sm font-medium">{error}</p>
                  </div>
                </div>
              )}
              {success && (
                <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-green-700 text-sm font-medium">{success}</p>
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  minLength={6}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                  minLength={6}
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 sm:flex-none px-6 py-2.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 text-sm sm:text-base"
                >
                  {loading ? 'Changing...' : 'Save Password'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowChangePassword(false);
                    setError('');
                    setSuccess('');
                  }}
                  className="flex-1 sm:flex-none px-6 py-2.5 sm:py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm sm:text-base"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Two-Factor Authentication */}
        <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Two-Factor Authentication</h3>
              <p className="text-sm text-gray-500 break-words">Add an extra layer of security</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 sm:ml-4">
              <input
                type="checkbox"
                checked={twoFactorEnabled}
                onChange={(e) => handleToggle2FA(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Active Sessions */}
        <ActiveSessionsSection />
      </div>
    </div>
  );
};

const ActiveSessionsSection = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await settingsAPI.getSessions();
      setSessions(response.data.sessions || []);
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeSession = async (sessionId) => {
    try {
      await settingsAPI.revokeSession(sessionId);
      fetchSessions();
    } catch (error) {
      console.error('Error revoking session:', error);
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
      <h3 className="font-bold text-gray-900 mb-2 text-base sm:text-lg">Active Sessions</h3>
      <p className="text-sm text-gray-500 mb-4 break-words">Manage devices where you're logged in</p>
      
      {sessions.length === 0 ? (
        <p className="text-sm text-gray-500">No active sessions</p>
      ) : (
        <div className="space-y-3">
          {sessions.map((session) => (
            <div key={session.id} className="p-3 sm:p-4 border border-gray-200 rounded-lg">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-medium text-gray-900 text-sm sm:text-base break-words">
                      {session.deviceInfo?.browser || 'Unknown Browser'} on {session.deviceInfo?.platform || 'Unknown'}
                    </span>
                    {session.isCurrent && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded-full whitespace-nowrap">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 break-words">
                    {session.ipAddress} • Last active: {new Date(session.lastActivity).toLocaleString()}
                  </p>
                </div>
                {!session.isCurrent && (
                  <button
                    onClick={() => handleRevokeSession(session.id)}
                    className="w-full sm:w-auto sm:ml-4 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium border border-red-200 sm:border-0"
                  >
                    Revoke
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      
      <button
        onClick={fetchSessions}
        className="mt-4 w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm sm:text-base"
      >
        View Sessions
      </button>
    </div>
  );
};

const BlockedContactsSettings = ({ settings, onUpdate }) => {
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (settings?.blockedUsers) {
      // Fetch blocked users details
      setBlockedUsers(settings.blockedUsers);
    }
    setLoading(false);
  }, [settings]);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Blocked Contacts</h2>
      <div className="text-center py-8 sm:py-12">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        </div>
        <p className="text-gray-500 font-medium text-sm sm:text-base">No blocked contacts</p>
        <p className="text-xs sm:text-sm text-gray-400 mt-2">Blocked users will appear here</p>
      </div>
    </div>
  );
};

const DisappearingMessagesSettings = ({ settings, onUpdate }) => {
  const [enabled, setEnabled] = useState(settings?.settings?.disappearingMessages || false);
  const [time, setTime] = useState(settings?.settings?.disappearingMessageTime || 86400000);

  const timeOptions = [
    { label: '24 hours', value: 86400000 },
    { label: '7 days', value: 604800000 },
    { label: '30 days', value: 2592000000 },
    { label: '90 days', value: 7776000000 }
  ];

  const handleToggle = async (newEnabled) => {
    try {
      await settingsAPI.updateSettings({
        disappearingMessages: newEnabled,
        disappearingMessageTime: time
      });
      setEnabled(newEnabled);
      onUpdate();
    } catch (error) {
      console.error('Error updating disappearing messages:', error);
    }
  };

  const handleTimeChange = async (newTime) => {
    try {
      await settingsAPI.updateSettings({
        disappearingMessages: enabled,
        disappearingMessageTime: newTime
      });
      setTime(newTime);
      onUpdate();
    } catch (error) {
      console.error('Error updating disappearing message time:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Disappearing Messages</h2>
      <div className="space-y-4">
        <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Enable Disappearing Messages</h3>
              <p className="text-sm text-gray-500 break-words">Messages will auto-delete after selected time</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 sm:ml-4">
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => handleToggle(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          {enabled && (
            <div className="space-y-2 mt-4">
              {timeOptions.map((option) => (
                <label key={option.value} className="flex items-center space-x-3 p-3 sm:p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="disappear-time"
                    checked={time === option.value}
                    onChange={() => handleTimeChange(option.value)}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0"
                  />
                  <span className="text-sm sm:text-base text-gray-700 font-medium">{option.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ReadReceiptsSettings = ({ settings, onUpdate }) => {
  const [enabled, setEnabled] = useState(settings?.settings?.readReceipts !== false);

  const handleToggle = async (newEnabled) => {
    try {
      await settingsAPI.updateSettings({ readReceipts: newEnabled });
      setEnabled(newEnabled);
      onUpdate();
    } catch (error) {
      console.error('Error updating read receipts:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Read Receipts</h2>
      <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Send Read Receipts</h3>
            <p className="text-sm text-gray-500 break-words">Let others know when you've read their messages</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 sm:ml-4">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => handleToggle(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-blue-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
      </div>
    </div>
  );
};

const LastSeenSettings = ({ settings, onUpdate }) => {
  const [lastSeen, setLastSeen] = useState(settings?.settings?.lastSeen || 'everyone');

  const handleChange = async (value) => {
    try {
      await settingsAPI.updateSettings({ lastSeen: value });
      setLastSeen(value);
      onUpdate();
    } catch (error) {
      console.error('Error updating last seen:', error);
    }
  };

  const options = [
    { value: 'everyone', label: 'Everyone', desc: 'All users can see your last seen' },
    { value: 'contacts', label: 'My Contacts', desc: 'Only your contacts can see your last seen' },
    { value: 'nobody', label: 'Nobody', desc: 'No one can see your last seen' }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Last Seen</h2>
      <div className="space-y-3">
        {options.map((option) => (
          <label key={option.value} className="flex items-start space-x-3 p-3 sm:p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 cursor-pointer transition-colors">
            <input
              type="radio"
              name="last-seen"
              checked={lastSeen === option.value}
              onChange={() => handleChange(option.value)}
              className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-1 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <span className="font-bold text-gray-900 block text-sm sm:text-base">{option.label}</span>
              <span className="text-xs sm:text-sm text-gray-500 break-words">{option.desc}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

// Theme utility function
const applyTheme = (themeValue) => {
  if (themeValue === 'dark') {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else if (themeValue === 'light') {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    // System - check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', 'system');
  }
};

const ThemeSettings = ({ settings, onUpdate }) => {
  const [theme, setTheme] = useState(settings?.settings?.theme || 'system');

  // Initialize theme on mount
  useEffect(() => {
    const currentTheme = settings?.settings?.theme || 'system';
    applyTheme(currentTheme);
  }, [settings?.settings?.theme]);

  // Listen for system theme changes when system theme is selected
  useEffect(() => {
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e) => {
        if (e.matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      };
      
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  const handleChange = async (newTheme) => {
    try {
      console.log('Changing theme to:', newTheme);
      await settingsAPI.updateSettings({ theme: newTheme });
      setTheme(newTheme);
      applyTheme(newTheme);
      onUpdate();
    } catch (error) {
      console.error('Error updating theme:', error);
      // Still apply theme locally even if API call fails
      applyTheme(newTheme);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-4 sm:mb-6">Theme</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {['Light', 'Dark', 'System'].map((themeName) => {
          const themeValue = themeName.toLowerCase();
          return (
            <button
              key={themeValue}
              onClick={() => handleChange(themeValue)}
              className={`p-4 sm:p-6 border-2 rounded-xl hover:border-blue-500 dark:hover:border-blue-400 transition-colors text-center ${
                theme === themeValue 
                  ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700'
              }`}
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg mx-auto mb-2 sm:mb-3 ${
                themeValue === 'light' ? 'bg-white border-2 border-gray-300 dark:border-gray-600' :
                themeValue === 'dark' ? 'bg-gray-900 dark:bg-gray-100' :
                'bg-gradient-to-br from-white to-gray-900 dark:from-gray-100 dark:to-gray-800'
              }`}></div>
              <span className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">{themeName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const WallpaperSettings = () => (
  <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Wallpaper</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
        <button key={num} className="aspect-square rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 hover:ring-2 hover:ring-blue-500 transition-all">
        </button>
      ))}
    </div>
    <button className="mt-4 w-full py-3 border-2 border-gray-300 rounded-xl hover:border-blue-500 text-gray-700 font-medium transition-colors">
      Choose Custom Wallpaper
    </button>
  </div>
);

const FontSizeSettings = ({ settings, onUpdate }) => {
  const [fontSize, setFontSize] = useState(settings?.settings?.fontSize || 'medium');

  const handleChange = async (newSize) => {
    try {
      await settingsAPI.updateSettings({ fontSize: newSize });
      setFontSize(newSize);
      onUpdate();
    } catch (error) {
      console.error('Error updating font size:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Font Size</h2>
      <div className="space-y-3 sm:space-y-4">
        {['Small', 'Medium', 'Large'].map((size) => {
          const sizeValue = size.toLowerCase();
          return (
            <label key={sizeValue} className="flex items-center space-x-3 p-3 sm:p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 cursor-pointer transition-colors">
              <input
                type="radio"
                name="font-size"
                checked={fontSize === sizeValue}
                onChange={() => handleChange(sizeValue)}
                className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0"
              />
              <span className={`font-bold text-gray-900 flex-1 min-w-0 break-words ${
                sizeValue === 'small' ? 'text-sm' :
                sizeValue === 'medium' ? 'text-base' :
                'text-lg'
              }`}>
                {size} - Sample text preview
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
};

const MediaSettings = () => (
  <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Media Auto-Download</h2>
    <div className="space-y-4">
      {['Photos', 'Audio', 'Videos', 'Documents'].map((type) => (
        <div key={type} className="p-3 sm:p-4 border-2 border-gray-200 rounded-xl">
          <h3 className="font-bold text-gray-900 mb-3 text-base sm:text-lg">{type}</h3>
          <div className="space-y-2">
            {['Wi-Fi', 'Mobile Data', 'Roaming'].map((network) => (
              <label key={network} className="flex items-center justify-between p-2 sm:p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <span className="text-sm sm:text-base text-gray-700 font-medium">{network}</span>
                <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                  <input type="checkbox" defaultChecked={network === 'Wi-Fi'} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const MessageNotificationsSettings = ({ settings, onUpdate }) => {
  const [sound, setSound] = useState(settings?.settings?.notificationSound !== false);
  const [vibration, setVibration] = useState(settings?.settings?.notificationVibration !== false);
  const [popup, setPopup] = useState(settings?.settings?.notificationPopup || false);

  const handleToggle = async (key, value) => {
    try {
      await settingsAPI.updateSettings({ [key]: value });
      if (key === 'notificationSound') setSound(value);
      if (key === 'notificationVibration') setVibration(value);
      if (key === 'notificationPopup') setPopup(value);
      onUpdate();
    } catch (error) {
      console.error('Error updating notification settings:', error);
    }
  };

  const notificationOptions = [
    { key: 'notificationSound', label: 'Sound', desc: 'Play sound for new messages', value: sound, setter: setSound },
    { key: 'notificationVibration', label: 'Vibration', desc: 'Vibrate on new messages', value: vibration, setter: setVibration },
    { key: 'notificationPopup', label: 'Popup', desc: 'Show popup notifications', value: popup, setter: setPopup }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Message Notifications</h2>
      <div className="space-y-4">
        {notificationOptions.map((item) => (
          <div key={item.key} className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">{item.label}</h3>
                <p className="text-sm text-gray-500 break-words">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 sm:ml-4">
                <input
                  type="checkbox"
                  checked={item.value}
                  onChange={(e) => handleToggle(item.key, e.target.checked)}
                  className="sr-only peer"
                />
                <div className={`w-11 h-6 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${
                  item.value ? 'bg-blue-600' : 'bg-gray-200'
                }`}></div>
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const GroupNotificationsSettings = ({ settings, onUpdate }) => {
  const [groupNotifications, setGroupNotifications] = useState(settings?.settings?.groupNotifications || 'all');

  const handleChange = async (value) => {
    try {
      await settingsAPI.updateSettings({ groupNotifications: value });
      setGroupNotifications(value);
      onUpdate();
    } catch (error) {
      console.error('Error updating group notifications:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Group Notifications</h2>
      <div className="p-4 sm:p-6 border-2 border-gray-200 rounded-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 mb-1 text-base sm:text-lg">Group Notifications</h3>
            <p className="text-sm text-gray-500 break-words">Receive notifications for group messages</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer flex-shrink-0 sm:ml-4">
            <input
              type="checkbox"
              checked={groupNotifications !== 'mute'}
              onChange={(e) => handleChange(e.target.checked ? 'all' : 'mute')}
              className="sr-only peer"
            />
            <div className={`w-11 h-6 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${
              groupNotifications !== 'mute' ? 'bg-blue-600' : 'bg-gray-200'
            }`}></div>
          </label>
        </div>
        {groupNotifications !== 'mute' && (
          <div className="space-y-2 mt-4">
            {['All Messages', 'Mentions Only'].map((option) => {
              const value = option === 'All Messages' ? 'all' : 'mentions';
              return (
                <label key={value} className="flex items-center space-x-3 p-3 sm:p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="group-notify"
                    checked={groupNotifications === value}
                    onChange={() => handleChange(value)}
                    className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0"
                  />
                  <span className="text-sm sm:text-base text-gray-700 font-medium">{option}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const NotificationToneSettings = ({ settings, onUpdate }) => {
  const [tone, setTone] = useState(settings?.settings?.notificationTone || 'default');

  const handleChange = async (newTone) => {
    try {
      await settingsAPI.updateSettings({ notificationTone: newTone });
      setTone(newTone);
      onUpdate();
    } catch (error) {
      console.error('Error updating notification tone:', error);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Notification Tone</h2>
      <div className="space-y-3">
        {['Default', 'Chime', 'Bell', 'Pop', 'Whistle'].map((toneName) => {
          const toneValue = toneName.toLowerCase();
          return (
            <label key={toneValue} className="flex items-center justify-between p-3 sm:p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 cursor-pointer transition-colors">
              <span className="font-bold text-gray-900 text-sm sm:text-base">{toneName}</span>
              <input
                type="radio"
                name="tone"
                checked={tone === toneValue}
                onChange={() => handleChange(toneValue)}
                className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
};

const KeyboardShortcutsSettings = () => (
  <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Keyboard Shortcuts</h2>
    <div className="space-y-3 sm:space-y-4">
      {[
        { key: 'Ctrl + K', action: 'Search' },
        { key: 'Ctrl + N', action: 'New Chat' },
        { key: 'Ctrl + /', action: 'Keyboard Shortcuts' },
        { key: 'Esc', action: 'Close/Back' },
        { key: 'Enter', action: 'Send Message' },
        { key: 'Shift + Enter', action: 'New Line' }
      ].map((shortcut) => (
        <div key={shortcut.key} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 p-3 sm:p-4 border-2 border-gray-200 rounded-xl">
          <span className="font-bold text-gray-900 text-sm sm:text-base">{shortcut.action}</span>
          <kbd className="px-3 py-1.5 sm:py-1 bg-gray-100 text-gray-700 rounded-lg font-mono text-xs sm:text-sm border border-gray-300 text-center sm:text-left">
            {shortcut.key}
          </kbd>
        </div>
      ))}
    </div>
  </div>
);

const HelpCenterSettings = () => {
  const [expandedTopic, setExpandedTopic] = useState(null);

  const helpTopics = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: '🚀',
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Welcome to E2EE Chat!</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              E2EE Chat is a secure messaging application with end-to-end encryption. Your messages are encrypted on your device and can only be decrypted by the recipient.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">First Steps:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Create an account or log in if you already have one</li>
              <li>Your encryption keys are automatically generated and stored locally</li>
              <li>Start chatting with other users - all messages are encrypted automatically</li>
              <li>Customize your profile and settings to your preference</li>
            </ol>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Key Features:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>End-to-end encryption for all messages</li>
              <li>Real-time messaging with instant delivery</li>
              <li>Secure key exchange using X25519</li>
              <li>Private key stored only on your device</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'send-messages',
      title: 'How to Send Messages',
      icon: '💬',
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Sending Your First Message:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Go to the Chat section from the sidebar</li>
              <li>Select a user from your contacts list</li>
              <li>Type your message in the input field at the bottom</li>
              <li>Press Enter or click the Send button</li>
              <li>Your message is automatically encrypted before sending</li>
            </ol>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Message Features:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><strong>Encryption:</strong> All messages are encrypted with AES-GCM</li>
              <li><strong>Real-time:</strong> Messages are delivered instantly</li>
              <li><strong>Status Indicators:</strong> See when messages are sent, delivered, or read</li>
              <li><strong>Typing Indicators:</strong> Know when someone is typing</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Keyboard Shortcuts:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">Enter</kbd> - Send message</li>
              <li><kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">Shift + Enter</kbd> - New line</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'privacy-security',
      title: 'Privacy & Security',
      icon: '🔒',
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">End-to-End Encryption:</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
              E2EE Chat uses industry-standard encryption to protect your messages. Here's how it works:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Each user has a unique key pair (public and private key)</li>
              <li>Your private key never leaves your device</li>
              <li>Messages are encrypted using the recipient's public key</li>
              <li>Only the recipient can decrypt messages using their private key</li>
              <li>Even we cannot read your messages</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Security Features:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><strong>X25519 Key Exchange:</strong> Secure key exchange protocol</li>
              <li><strong>AES-GCM Encryption:</strong> Military-grade encryption for messages</li>
              <li><strong>Local Key Storage:</strong> Private keys stored securely on your device</li>
              <li><strong>Two-Factor Authentication:</strong> Optional 2FA for extra security</li>
              <li><strong>Session Management:</strong> View and manage active sessions</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Privacy Settings:</h4>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Control who can see your last seen status</li>
              <li>Enable or disable read receipts</li>
              <li>Set up disappearing messages</li>
              <li>Block unwanted users</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      icon: '🔧',
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Common Issues:</h4>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">Can't connect to server</h5>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Make sure the backend server is running on port 5000. Check the terminal for any error messages.
                </p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">Messages not sending</h5>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Check your internet connection. If the issue persists, try refreshing the page or restarting the app.
                </p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">Can't decrypt messages</h5>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  This usually happens if your private key is missing. Try logging out and logging back in to regenerate keys.
                </p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">MongoDB connection error</h5>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Make sure MongoDB service is running. On Windows, run: <code className="bg-gray-200 dark:bg-gray-600 px-1 rounded">net start MongoDB</code>
                </p>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Still Need Help?</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              If you're still experiencing issues, please contact our support team.
            </p>
            <a 
              href="mailto:support@e2eechat.com" 
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
            >
              Contact Support
            </a>
          </div>
        </div>
      )
    },
    {
      id: 'faqs',
      title: 'FAQs',
      icon: '❓',
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Q: Is my data really secure?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A: Yes! All messages are encrypted end-to-end. Your private key never leaves your device, and even we cannot read your messages.
              </p>
            </div>
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Q: What happens if I lose my device?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A: Your private key is stored locally on your device. If you lose your device, you'll need to generate a new key pair. Your old messages cannot be decrypted on a new device.
              </p>
            </div>
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Q: Can I use this on multiple devices?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A: Currently, each device has its own key pair. Messages sent from one device cannot be decrypted on another device. Multi-device support is coming soon!
              </p>
            </div>
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Q: How do disappearing messages work?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A: Disappearing messages automatically delete after a set time period (24 hours, 7 days, 30 days, or 90 days). Once deleted, they cannot be recovered.
              </p>
            </div>
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Q: Is this app free?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A: Yes! E2EE Chat is completely free to use with all features available.
              </p>
            </div>
            <div className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
              <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-base">Q: How do I change my password?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                A: Go to Settings → Security → Change Password. Enter your current password and choose a new one (minimum 6 characters).
              </p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const toggleTopic = (topicId) => {
    setExpandedTopic(expandedTopic === topicId ? null : topicId);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-4 sm:mb-6">Help Center</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Find answers to common questions and learn how to use E2EE Chat
      </p>
      <div className="space-y-3 sm:space-y-4">
        {helpTopics.map((topic) => (
          <div key={topic.id} className="border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden transition-all">
            <button
              onClick={() => toggleTopic(topic.id)}
              className={`w-full text-left p-3 sm:p-4 hover:bg-blue-50 dark:hover:bg-gray-700/50 transition-colors flex items-center justify-between ${
                expandedTopic === topic.id ? 'bg-blue-50 dark:bg-gray-700/50 border-b-2 border-gray-200 dark:border-gray-700' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{topic.icon}</span>
                <span className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">{topic.title}</span>
              </div>
              <svg
                className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform flex-shrink-0 ${
                  expandedTopic === topic.id ? 'transform rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {expandedTopic === topic.id && (
              <div className="p-4 sm:p-6 bg-white dark:bg-gray-800 border-t-2 border-gray-200 dark:border-gray-700 animate-fade-in">
                {topic.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const ContactUsSettings = () => {
  const [reportForm, setReportForm] = useState({ subject: '', message: '' });
  const [showReportForm, setShowReportForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleReportSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to backend
    console.log('Report submitted:', reportForm);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowReportForm(false);
      setReportForm({ subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white mb-4 sm:mb-6">Contact Us</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Get in touch with our support team or report any issues you're experiencing
      </p>
      <div className="space-y-3 sm:space-y-4">
        <div className="p-4 sm:p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-base sm:text-lg">Email Support</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Get help via email</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 break-words font-mono">support@e2eechat.com</p>
          <a 
            href="mailto:support@e2eechat.com?subject=Support Request" 
            className="inline-flex items-center space-x-2 w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base text-center justify-center"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>Send Email</span>
          </a>
        </div>

        <div className="p-4 sm:p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-base sm:text-lg">Report a Problem</h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Report bugs or issues</p>
            </div>
          </div>
          
          {!showReportForm ? (
            <button 
              onClick={() => setShowReportForm(true)}
              className="w-full sm:w-auto px-4 py-2.5 sm:py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium text-sm sm:text-base"
            >
              Report Issue
            </button>
          ) : (
            <form onSubmit={handleReportSubmit} className="space-y-4">
              {submitted && (
                <div className="p-3 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 rounded-lg">
                  <p className="text-sm text-green-700 dark:text-green-400 font-medium">
                    ✓ Report submitted successfully! We'll get back to you soon.
                  </p>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={reportForm.subject}
                  onChange={(e) => setReportForm({ ...reportForm, subject: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Brief description of the issue"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  value={reportForm.message}
                  onChange={(e) => setReportForm({ ...reportForm, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                  placeholder="Describe the issue in detail..."
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                >
                  Submit Report
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowReportForm(false);
                    setReportForm({ subject: '', message: '' });
                  }}
                  className="flex-1 sm:flex-none px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="p-4 sm:p-6 border-2 border-gray-200 dark:border-gray-700 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">Response Time</h3>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            We typically respond within 24-48 hours. For urgent issues, please mention "URGENT" in your subject line.
          </p>
        </div>
      </div>
    </div>
  );
};

const PrivacyPolicySettings = () => (
  <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Privacy Policy</h2>
    <div className="prose max-w-none">
      <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 break-words">
        Your privacy is important to us. This privacy policy explains how we collect, use, and protect your information.
      </p>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Data Collection</h3>
          <p className="text-xs sm:text-sm text-gray-600 break-words">We collect minimal data necessary for the service to function.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">End-to-End Encryption</h3>
          <p className="text-xs sm:text-sm text-gray-600 break-words">All messages are encrypted end-to-end. We cannot read your messages.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Data Storage</h3>
          <p className="text-xs sm:text-sm text-gray-600 break-words">Your data is stored securely and encrypted at rest.</p>
        </div>
      </div>
    </div>
  </div>
);

const TermsOfServiceSettings = () => (
  <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Terms of Service</h2>
    <div className="prose max-w-none">
      <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 break-words">
        By using E2EE Chat, you agree to the following terms and conditions.
      </p>
      <div className="space-y-3 sm:space-y-4">
        <div>
          <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Acceptable Use</h3>
          <p className="text-xs sm:text-sm text-gray-600 break-words">You agree to use the service responsibly and legally.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Service Availability</h3>
          <p className="text-xs sm:text-sm text-gray-600 break-words">We strive for 99.9% uptime but cannot guarantee uninterrupted service.</p>
        </div>
        <div>
          <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Limitation of Liability</h3>
          <p className="text-xs sm:text-sm text-gray-600 break-words">We are not liable for any damages arising from use of the service.</p>
        </div>
      </div>
    </div>
  </div>
);

const AboutSettings = ({ user }) => (
  <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">About</h2>
    <div className="space-y-4 sm:space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <span className="text-3xl sm:text-4xl">🔒</span>
        </div>
        <h3 className="text-lg sm:text-xl font-black text-gray-900 mb-2">E2EE Chat</h3>
        <p className="text-sm sm:text-base text-gray-500">Version 1.0.0</p>
      </div>
      <div className="space-y-3">
        <div className="p-3 sm:p-4 border-2 border-gray-200 rounded-xl">
          <p className="text-xs sm:text-sm text-gray-600 break-words leading-relaxed">
            End-to-End Encrypted Chat Application built with React, Node.js, and MongoDB.
            Your messages are encrypted and secure.
          </p>
        </div>
        <div className="p-3 sm:p-4 border-2 border-gray-200 rounded-xl">
          <p className="text-xs sm:text-sm text-gray-600 font-medium mb-2 break-words">© 2024 E2EE Chat. All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
);

const AccountInfoSettings = ({ user }) => {
  const [accountInfo, setAccountInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccountInfo();
  }, []);

  const fetchAccountInfo = async () => {
    try {
      const response = await usersAPI.getMe();
      setAccountInfo(response.data);
      // Update user context with account info if needed
      if (response.data.createdAt && !user?.createdAt) {
        // Optionally update the user context
      }
    } catch (error) {
      console.error('Error fetching account info:', error);
      // If API fails, use user data from context as fallback
      if (user) {
        setAccountInfo({
          createdAt: user.createdAt,
          storageUsed: 0,
          messageCount: 0
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'N/A';
    }
  };

  const formatStorage = (kb) => {
    if (!kb && kb !== 0) return '0 KB / Unlimited';
    if (kb < 1024) {
      return `${kb} KB / Unlimited`;
    } else if (kb < 1024 * 1024) {
      return `${(kb / 1024).toFixed(2)} MB / Unlimited`;
    } else {
      return `${(kb / (1024 * 1024)).toFixed(2)} GB / Unlimited`;
    }
  };

  const getDaysAgo = (dateString) => {
    if (!dateString) return null;
    try {
      const daysAgo = Math.floor((new Date() - new Date(dateString)) / (1000 * 60 * 60 * 24));
      if (daysAgo < 0) return null;
      if (daysAgo === 0) return 'Today';
      if (daysAgo === 1) return '1 day ago';
      return `${daysAgo.toLocaleString()} days ago`;
    } catch (e) {
      return null;
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6">Account Information</h2>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  const accountCreated = accountInfo?.createdAt || user?.createdAt;
  const storageUsed = accountInfo?.storageUsed || 0;
  const messageCount = accountInfo?.messageCount || 0;
  const daysAgoText = getDaysAgo(accountCreated);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6">Account Information</h2>
      <div className="space-y-3 sm:space-y-4">
        <div className="p-3 sm:p-4 lg:p-6 border-2 border-gray-200 rounded-xl hover:border-blue-500 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base lg:text-lg">Account Created</h3>
              <p className="text-xs sm:text-sm text-gray-500 break-words">{formatDate(accountCreated)}</p>
              {daysAgoText && (
                <p className="text-xs text-gray-400 mt-1">
                  {daysAgoText}
                </p>
              )}
            </div>
            <div className="flex-shrink-0 sm:ml-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 sm:p-4 lg:p-6 border-2 border-gray-200 rounded-xl hover:border-green-500 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base lg:text-lg">Account Type</h3>
              <p className="text-xs sm:text-sm text-gray-500 break-words">Free Account</p>
              <p className="text-xs text-gray-400 mt-1">Full access to all features</p>
            </div>
            <div className="flex-shrink-0 sm:ml-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 sm:p-4 lg:p-6 border-2 border-gray-200 rounded-xl hover:border-purple-500 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base lg:text-lg">Storage Used</h3>
              <p className="text-xs sm:text-sm text-gray-500 break-words">{formatStorage(storageUsed)}</p>
              <p className="text-xs text-gray-400 mt-1">{messageCount.toLocaleString()} messages stored</p>
            </div>
            <div className="flex-shrink-0 sm:ml-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 sm:p-4 lg:p-6 border-2 border-gray-200 rounded-xl hover:border-orange-500 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 mb-1 text-sm sm:text-base lg:text-lg">User ID</h3>
              <p className="text-xs sm:text-sm text-gray-500 font-mono break-all">{user?.id || user?._id || 'N/A'}</p>
              <p className="text-xs text-gray-400 mt-1">Your unique account identifier</p>
            </div>
            <div className="flex-shrink-0 sm:ml-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
