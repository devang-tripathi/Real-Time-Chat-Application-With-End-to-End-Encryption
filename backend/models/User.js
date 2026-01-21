import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 20
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  publicKey: {
    type: String,
    required: true,
    trim: true
  },
  lastSeen: {
    type: Date,
    default: Date.now
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  profilePicture: {
    type: String,
    default: null
  },
  status: {
    type: String,
    default: 'Hey there! I am using E2EE Chat'
  },
  twoFactorEnabled: {
    type: Boolean,
    default: false
  },
  twoFactorSecret: {
    type: String,
    default: null
  },
  settings: {
    readReceipts: {
      type: Boolean,
      default: true
    },
    lastSeen: {
      type: String,
      enum: ['everyone', 'contacts', 'nobody'],
      default: 'everyone'
    },
    disappearingMessages: {
      type: Boolean,
      default: false
    },
    disappearingMessageTime: {
      type: Number,
      default: 86400000 // 24 hours in milliseconds
    },
    theme: {
      type: String,
      enum: ['light', 'dark', 'system'],
      default: 'system'
    },
    notificationSound: {
      type: Boolean,
      default: true
    },
    notificationVibration: {
      type: Boolean,
      default: true
    },
    notificationPopup: {
      type: Boolean,
      default: false
    },
    notificationTone: {
      type: String,
      default: 'default'
    },
    groupNotifications: {
      type: String,
      enum: ['all', 'mentions', 'mute'],
      default: 'all'
    },
    fontSize: {
      type: String,
      enum: ['small', 'medium', 'large'],
      default: 'medium'
    }
  },
  blockedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.passwordHash);
};

const User = mongoose.model('User', userSchema);

export default User;

