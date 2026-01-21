import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../utils/api';
import { generateKeyPair, storePrivateKey } from '../utils/encryption';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Check for existing token and user
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const register = async (username, email, password) => {
    try {
      // Generate key pair for new user
      const keyPair = generateKeyPair();
      
      console.log('Registering user:', { username, email, publicKey: keyPair.publicKey?.substring(0, 20) + '...' });
      
      const response = await authAPI.register({
        username,
        email,
        password,
        publicKey: keyPair.publicKey
      });

      console.log('Registration response:', response.data);

      const { token: newToken, user: newUser } = response.data;
      
      // Store private key locally (use _id if id is not available)
      const userId = newUser.id || newUser._id;
      await storePrivateKey(userId, keyPair.privateKey);
      
      // Store token and user
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify({ ...newUser, id: userId }));
      
      setToken(newToken);
      setUser({ ...newUser, id: userId });
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response);
      
      // Better error handling with detailed messages
      let errorMessage = 'Registration failed';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (!error.response) {
        // Network error - backend not reachable
        if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
          errorMessage = 'Cannot connect to server. Please make sure the backend server is running on port 5000.';
        } else if (error.code === 'ETIMEDOUT' || error.message.includes('timeout')) {
          errorMessage = 'Request timeout. The server is taking too long to respond.';
        } else {
          errorMessage = `Network Error: ${error.message || 'Unable to connect to server. Please check if the backend is running.'}`;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  };

  const login = async (email, password) => {
    try {
      console.log('Login attempt:', { email });
      
      // Validate input
      if (!email || !password) {
        return {
          success: false,
          error: 'Email and password are required'
        };
      }

      const response = await authAPI.login({ email: email.trim(), password });
      
      console.log('Login response received:', response.status);
      
      if (!response.data) {
        return {
          success: false,
          error: 'Invalid response from server'
        };
      }

      const { token: newToken, user: newUser } = response.data;
      
      if (!newToken || !newUser) {
        return {
          success: false,
          error: 'Invalid response data from server'
        };
      }
      
      // Normalize user ID (handle both _id and id)
      const userId = newUser.id || newUser._id;
      
      if (!userId) {
        return {
          success: false,
          error: 'User ID not found in response'
        };
      }
      
      console.log('Processing user:', userId);
      
      // Retrieve private key for user
      try {
        const { getPrivateKey } = await import('../utils/encryption');
        const privateKey = await getPrivateKey(userId);
        
        // If private key doesn't exist, generate a new key pair
        // (This shouldn't happen in production, but handles edge cases)
        if (!privateKey) {
          console.log('Private key not found, generating new key pair');
          const keyPair = generateKeyPair();
          await storePrivateKey(userId, keyPair.privateKey);
          // Update public key on server
          const { usersAPI } = await import('../utils/api');
          await usersAPI.updatePublicKey(keyPair.publicKey);
        }
      } catch (keyError) {
        console.error('Error handling encryption keys:', keyError);
        // Continue with login even if key handling fails
        // This is not critical for basic login functionality
      }
      
      // Store token and user
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify({ ...newUser, id: userId }));
      
      setToken(newToken);
      setUser({ ...newUser, id: userId });
      
      console.log('Login successful');
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      console.error('Error message:', error.message);
      
      // Better error handling
      let errorMessage = 'Login failed';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.status === 401) {
        errorMessage = 'Invalid email or password';
      } else if (error.response?.status === 400) {
        errorMessage = error.response.data?.message || 'Invalid request';
      } else if (!error.response) {
        // Network error
        if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
          errorMessage = 'Cannot connect to server. Please make sure the backend server is running.';
        } else if (error.code === 'ETIMEDOUT' || error.message.includes('timeout')) {
          errorMessage = 'Request timeout. Please try again.';
        } else {
          errorMessage = `Connection error: ${error.message || 'Unable to connect to server'}`;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

