# E2EE Chat Backend

Backend server for the End-to-End Encrypted Chat Application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

3. Start the server:
```bash
npm run dev
```

## API Endpoints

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

## Socket.io Events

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

