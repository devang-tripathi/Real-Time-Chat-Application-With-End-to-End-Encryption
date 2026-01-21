import React from 'react';

const UserAvatar = ({ user, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl'
  };

  const sizeClass = sizes[size] || sizes.md;
  const initial = user?.username?.charAt(0).toUpperCase() || '?';
  
  // Generate gradient color based on username
  const getGradientColor = (username) => {
    if (!username) return 'from-blue-500 to-blue-600';
    
    const colors = [
      'from-blue-500 to-blue-600',
      'from-purple-500 to-purple-600',
      'from-pink-500 to-pink-600',
      'from-green-500 to-green-600',
      'from-yellow-500 to-yellow-600',
      'from-indigo-500 to-indigo-600',
      'from-red-500 to-red-600',
      'from-cyan-500 to-cyan-600',
    ];
    
    const index = username.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const gradientClass = getGradientColor(user?.username);

  return (
    <div className={`relative ${sizeClass} ${className} flex-shrink-0`}>
      {user?.profilePicture ? (
        <img
          src={user.profilePicture}
          alt={user.username}
          className={`w-full h-full rounded-full object-cover border-2 border-white shadow-lg`}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center text-white font-black shadow-lg`}>
          {initial}
        </div>
      )}
    </div>
  );
};

export default UserAvatar;

