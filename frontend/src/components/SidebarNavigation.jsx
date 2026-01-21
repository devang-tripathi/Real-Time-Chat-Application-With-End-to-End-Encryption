import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UserAvatar from './UserAvatar';

const SidebarNavigation = ({ onSectionChange, activeSection = 'chat' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const profileMenuRef = useRef(null);
  const profileButtonRef = useRef(null);

  // Calculate menu position and close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        profileButtonRef.current &&
        !profileMenuRef.current.contains(event.target) &&
        !profileButtonRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }
    };

    const calculatePosition = () => {
      if (profileButtonRef.current && showProfileMenu) {
        const rect = profileButtonRef.current.getBoundingClientRect();
        const menuWidth = 240; // min-w-[240px]
        const menuHeight = 120; // Approximate height
        const spacing = 12; // Space between button and menu
        
        let left = rect.left + rect.width / 2 - menuWidth / 2;
        let top = rect.top - menuHeight - spacing;
        
        // Ensure menu doesn't go off screen
        if (left < 10) left = 10;
        if (left + menuWidth > window.innerWidth - 10) {
          left = window.innerWidth - menuWidth - 10;
        }
        if (top < 10) {
          // If not enough space above, show below
          top = rect.bottom + spacing;
        }
        
        setMenuPosition({
          top: top,
          left: left
        });
      }
    };

    if (showProfileMenu) {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        calculatePosition();
      }, 0);
      window.addEventListener('resize', calculatePosition);
      window.addEventListener('scroll', calculatePosition, true);
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', calculatePosition, true);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showProfileMenu]);

  const menuItems = [
    {
      id: 'chat',
      label: 'Messages',
      icon: (
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
        </svg>
      ),
      badge: null,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'contacts',
      label: 'Contacts',
      icon: (
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      ),
      badge: null,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      id: 'chatbot',
      label: 'AI Assistant',
      icon: (
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 12h-2v-2h2v2zm0-4h-2V6h2v4z"/>
        </svg>
      ),
      badge: 'NEW',
      gradient: 'from-indigo-500 to-purple-500',
      isNew: true
    },
    {
      id: 'groups',
      label: 'Groups',
      icon: (
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      ),
      badge: null,
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const handleItemClick = (itemId) => {
    if (onSectionChange) {
      onSectionChange(itemId);
    }
  };

  return (
    <div className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-6 shadow-lg relative overflow-visible">
      {/* Logo/App Icon */}
      <div className="relative mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-2xl">🔒</span>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 flex flex-col space-y-4 w-full px-2">
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => handleItemClick(item.id)}
                className={`
                  relative w-full aspect-square flex items-center justify-center rounded-xl transition-all duration-300
                  ${isActive 
                    ? `bg-gradient-to-br ${item.gradient} text-white shadow-lg transform scale-105` 
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
                  }
                `}
                title={item.label}
              >
                {item.icon}
                {item.badge && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                {item.isNew && !isActive && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                )}
              </button>
              
              {/* Tooltip */}
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                {item.label}
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div className="w-8 h-px bg-gray-200"></div>

      {/* Settings */}
      <button
        onClick={() => navigate('/settings')}
        className={`
          w-full aspect-square flex items-center justify-center rounded-xl transition-all duration-300
          ${location.pathname === '/settings'
            ? 'bg-gradient-to-br from-gray-700 to-gray-900 text-white shadow-lg'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
          }
        `}
        title="Settings"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41l-0.36,2.54c-0.59,0.24-1.13,0.56-1.62,0.94l-2.39-0.96c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>
        </svg>
      </button>

      {/* Profile Picture */}
      <div className="relative w-12 h-12 mb-2" style={{ zIndex: 1000 }}>
        <button
          ref={profileButtonRef}
          onClick={() => setShowProfileMenu(!showProfileMenu)}
          className="w-full h-full rounded-full ring-2 ring-gray-200 hover:ring-blue-500 transition-all overflow-hidden p-0.5"
        >
          <div className="w-full h-full rounded-full overflow-hidden">
            <UserAvatar user={user} size="md" />
          </div>
        </button>
        
        {/* Online Status */}
        <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full z-10"></div>

        {/* Profile Menu - Fixed positioning with dynamic calculation */}
        {showProfileMenu && menuPosition.top > 0 && (
          <div 
            ref={profileMenuRef}
            className="fixed bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-visible z-[9999] min-w-[240px] max-w-[280px]"
            style={{
              top: `${menuPosition.top}px`,
              left: `${menuPosition.left}px`
            }}
          >
            {/* User Info Section */}
            <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
              <p className="font-bold text-gray-900 text-sm mb-1">{user?.username}</p>
              <p className="text-xs text-gray-500 break-all">{user?.email}</p>
            </div>
            
            {/* Menu Items */}
            <div className="py-1">
              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate('/profile');
                }}
                className="w-full text-left px-4 py-3 hover:bg-blue-50 rounded-lg text-sm font-medium text-gray-700 flex items-center space-x-3 transition-colors mx-1"
              >
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Profile</span>
              </button>
              <button
                onClick={() => {
                  setShowProfileMenu(false);
                  logout();
                }}
                className="w-full text-left px-4 py-3 hover:bg-red-50 rounded-lg text-sm font-medium text-red-600 flex items-center space-x-3 transition-colors mx-1"
              >
                <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarNavigation;

