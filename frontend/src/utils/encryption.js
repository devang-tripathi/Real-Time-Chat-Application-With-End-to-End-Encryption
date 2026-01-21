import nacl from 'tweetnacl';

// Utility functions for base64 encoding/decoding (since tweetnacl-util is not needed)
const encodeBase64 = (arr) => {
  if (arr instanceof Uint8Array) {
    return btoa(String.fromCharCode.apply(null, Array.from(arr)));
  }
  return btoa(String.fromCharCode.apply(null, arr));
};

const decodeBase64 = (str) => {
  const binaryString = atob(str);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

const decodeUTF8 = (str) => {
  const encoder = new TextEncoder();
  return encoder.encode(str);
};

const encodeUTF8 = (arr) => {
  const decoder = new TextDecoder();
  return decoder.decode(arr);
};

// Generate X25519 key pair
export const generateKeyPair = () => {
  const keyPair = nacl.box.keyPair();
  return {
    publicKey: encodeBase64(keyPair.publicKey),
    privateKey: encodeBase64(keyPair.secretKey)
  };
};

// Derive shared secret using X25519
export const deriveSharedSecret = (myPrivateKey, theirPublicKey) => {
  try {
    const myPrivateKeyBytes = decodeBase64(myPrivateKey);
    const theirPublicKeyBytes = decodeBase64(theirPublicKey);
    
    const sharedSecret = nacl.box.before(theirPublicKeyBytes, myPrivateKeyBytes);
    return encodeBase64(sharedSecret);
  } catch (error) {
    console.error('Error deriving shared secret:', error);
    throw new Error('Failed to derive shared secret');
  }
};

// Generate AES key from shared secret (using first 32 bytes as key)
export const generateAESKey = (sharedSecret) => {
  const sharedSecretBytes = decodeBase64(sharedSecret);
  // Use the first 32 bytes as the AES key
  return sharedSecretBytes.slice(0, 32);
};

// Encrypt message using AES-GCM (simulated with NaCl secretbox which uses XSalsa20-Poly1305)
// For true AES-GCM, you would use Web Crypto API, but NaCl is simpler and secure
export const encryptMessage = (message, sharedSecret) => {
  try {
    const key = generateAESKey(sharedSecret);
    const messageBytes = decodeUTF8(message);
    
    // Generate nonce (similar to IV in AES-GCM)
    const nonce = nacl.randomBytes(24);
    
    // Encrypt using secretbox (XSalsa20-Poly1305, similar security to AES-GCM)
    const encrypted = nacl.secretbox(messageBytes, nonce, key);
    
    return {
      encryptedText: encodeBase64(encrypted),
      iv: encodeBase64(nonce)
    };
  } catch (error) {
    console.error('Error encrypting message:', error);
    throw new Error('Failed to encrypt message');
  }
};

// Decrypt message
export const decryptMessage = (encryptedData, sharedSecret) => {
  try {
    const key = generateAESKey(sharedSecret);
    const encryptedBytes = decodeBase64(encryptedData.encryptedText);
    const nonce = decodeBase64(encryptedData.iv);
    
    // Decrypt using secretbox
    const decrypted = nacl.secretbox.open(encryptedBytes, nonce, key);
    
    if (!decrypted) {
      throw new Error('Failed to decrypt message');
    }
    
    return encodeUTF8(decrypted);
  } catch (error) {
    console.error('Error decrypting message:', error);
    throw new Error('Failed to decrypt message');
  }
};

// Store private key in IndexedDB
export const storePrivateKey = async (userId, privateKey) => {
  try {
    if (!window.indexedDB) {
      // Fallback to localStorage if IndexedDB is not available
      localStorage.setItem(`privateKey_${userId}`, privateKey);
      return;
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open('E2EEChatDB', 1);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(['keys'], 'readwrite');
        const store = transaction.objectStore('keys');
        const putRequest = store.put({ userId, privateKey, timestamp: Date.now() });
        
        putRequest.onsuccess = () => resolve();
        putRequest.onerror = () => reject(putRequest.error);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('keys')) {
          db.createObjectStore('keys', { keyPath: 'userId' });
        }
      };
    });
  } catch (error) {
    console.error('Error storing private key:', error);
    // Fallback to localStorage
    localStorage.setItem(`privateKey_${userId}`, privateKey);
  }
};

// Retrieve private key from IndexedDB
export const getPrivateKey = async (userId) => {
  try {
    // Try localStorage first (fallback)
    const localStorageKey = localStorage.getItem(`privateKey_${userId}`);
    if (localStorageKey) {
      return localStorageKey;
    }

    if (!window.indexedDB) {
      return null;
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open('E2EEChatDB', 1);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(['keys'], 'readonly');
        const store = transaction.objectStore('keys');
        const getRequest = store.get(userId);
        
        getRequest.onsuccess = () => {
          resolve(getRequest.result ? getRequest.result.privateKey : null);
        };
        getRequest.onerror = () => reject(getRequest.error);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('keys')) {
          db.createObjectStore('keys', { keyPath: 'userId' });
        }
      };
    });
  } catch (error) {
    console.error('Error retrieving private key:', error);
    return localStorage.getItem(`privateKey_${userId}`);
  }
};

// Store shared secrets for chats
export const storeSharedSecret = async (chatId, sharedSecret) => {
  try {
    const key = `sharedSecret_${chatId}`;
    localStorage.setItem(key, sharedSecret);
  } catch (error) {
    console.error('Error storing shared secret:', error);
  }
};

// Retrieve shared secret for a chat
export const getSharedSecret = (chatId) => {
  try {
    const key = `sharedSecret_${chatId}`;
    return localStorage.getItem(key);
  } catch (error) {
    console.error('Error retrieving shared secret:', error);
    return null;
  }
};

