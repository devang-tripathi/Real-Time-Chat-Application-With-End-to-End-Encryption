# Real-Time Chat Application with End-to-End Encryption

A secure, real-time chat web application that ensures complete privacy between users using end-to-end encryption (E2EE). Each message is encrypted on the sender's device and decrypted only on the receiver's device. The server merely relays encrypted data — it cannot decrypt or read messages.

## 🚀 Features

- **End-to-End Encryption**: X25519 for key exchange and AES-GCM (via NaCl) for message encryption
- **Real-time Messaging**: Instant message delivery using Socket.io
- **User Authentication**: Secure JWT-based authentication
- **Typing Indicators**: See when someone is typing
- **Message Status**: Delivery and read receipts
- **Online/Offline Status**: See who's online in real-time
- **Modern UI**: Clean, responsive interface with Tailwind CSS
- **Secure Key Storage**: Private keys stored locally in IndexedDB

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- Tailwind CSS
- Socket.io Client
- TweetNaCl (for encryption)

### Backend
- Node.js
- Express.js
- Socket.io
- MongoDB (Mongoose)
- JWT (JSON Web Token)
- bcrypt (password hashing)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

4. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🔐 Encryption Flow

1. **User Registration/Login**: 
   - User generates X25519 key pair (public & private)
   - Public key is sent to server and stored
   - Private key is stored locally in IndexedDB

2. **Starting a Chat**:
   - User A requests User B's public key from server
   - User A derives shared secret using their private key and User B's public key
   - Shared secret is stored locally for this chat session

3. **Sending a Message**:
   - Message is encrypted using the shared secret (AES-GCM via NaCl)
   - Encrypted message and IV are sent to server via WebSocket
   - Server stores encrypted message and forwards to receiver

4. **Receiving a Message**:
   - Receiver receives encrypted message and IV
   - Message is decrypted using the shared secret
   - Decrypted message is displayed in the chat

## 📁 Project Structure

```
project/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Session.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── messages.js
│   ├── middleware/
│   │   └── auth.js
│   ├── socket/
│   │   └── socketHandler.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   ├── EncryptionBadge.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ChatDashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   ├── encryption.js
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## 🔒 Security Features

- **End-to-End Encryption**: Messages are encrypted on the client before sending
- **Secure Key Exchange**: X25519 key exchange for deriving shared secrets
- **Private Key Storage**: Private keys never leave the client device
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **HTTPS Ready**: Configured for HTTPS deployment

## 🚀 Deployment

### Backend Deployment (Render/Heroku)

1. Set environment variables in your hosting platform
2. Update `FRONTEND_URL` to your frontend URL
3. Deploy the backend

### Frontend Deployment (Vercel)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy to Vercel:
```bash
vercel --prod
```

3. Update environment variables in Vercel:
   - `VITE_API_URL`: Your backend API URL
   - `VITE_SOCKET_URL`: Your backend WebSocket URL

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in backend `.env`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/public-key` - Update public key

### Messages
- `GET /api/messages/:userId` - Get messages with a user
- `POST /api/messages` - Store a message
- `PUT /api/messages/:messageId/status` - Update message status

## 🔌 Socket.io Events

### Client to Server
- `send_message` - Send an encrypted message
- `typing` - Send typing indicator
- `message_read` - Mark message as read

### Server to Client
- `receive_message` - Receive an encrypted message
- `user_typing` - Receive typing indicator
- `message_delivered` - Message delivery confirmation
- `message_read_receipt` - Message read confirmation
- `user_online` - User came online
- `user_offline` - User went offline
- `online_users` - List of online users

## 🧪 Testing

1. Create two user accounts
2. Login with both accounts in different browsers/incognito windows
3. Start a chat between the two users
4. Verify messages are encrypted and decrypted correctly
5. Check typing indicators and message status

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⚠️ Important Notes

- This is a demonstration project. For production use, consider additional security measures:
  - Implement message forwarding secrecy
  - Add key rotation
  - Implement device verification
  - Add additional authentication factors
  - Regular security audits

- Private keys are stored in IndexedDB. Users should backup their keys securely.

- The server never has access to decrypted messages, ensuring true end-to-end encryption.

## 📞 Support

For issues and questions, please open an issue on the repository.

