# Quick Start Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### 3. MongoDB Setup

#### Option A: Local MongoDB

1. Install MongoDB locally
2. Start MongoDB service
3. Update `MONGODB_URI` in backend `.env` to `mongodb://localhost:27017/e2ee-chat`

#### Option B: MongoDB Atlas (Cloud)

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in backend `.env` with your Atlas connection string

### 4. Testing the Application

1. Open `http://localhost:5173` in your browser
2. Create a new account (this will generate your encryption keys)
3. Open another browser/incognito window
4. Create another account
5. Login with both accounts
6. Start a chat between the two users
7. Messages should be encrypted and decrypted automatically

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify `.env` file exists and has correct values
- Check if port 5000 is available

### Frontend won't connect to backend
- Verify backend is running on port 5000
- Check CORS settings in backend
- Verify `VITE_API_URL` and `VITE_SOCKET_URL` in frontend `.env`

### Encryption not working
- Clear browser localStorage and IndexedDB
- Re-register users to generate new keys
- Check browser console for errors

### Messages not appearing
- Check if Socket.io connection is established
- Verify both users are online
- Check browser console for errors

## Production Deployment

### Backend (Render/Heroku)

1. Set environment variables in your hosting platform
2. Update `FRONTEND_URL` to your frontend URL
3. Update `MONGODB_URI` to your production MongoDB URI
4. Deploy the backend

### Frontend (Vercel)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy to Vercel:
```bash
vercel --prod
```

3. Set environment variables in Vercel:
   - `VITE_API_URL`: Your backend API URL
   - `VITE_SOCKET_URL`: Your backend WebSocket URL

## Security Notes

- **Never commit `.env` files** to version control
- **Change JWT_SECRET** to a strong random string in production
- **Use HTTPS** in production
- **Keep private keys secure** - they are stored locally in the browser
- **Backup private keys** if you need to restore access

## Support

For issues and questions, please check the main README.md file or open an issue on the repository.

