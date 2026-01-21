# E2EE Chat Frontend

Frontend React application for the End-to-End Encrypted Chat Application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional):
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

To build for production:
```bash
npm run build
```

## Features

- End-to-end encryption using X25519 and NaCl
- Real-time messaging with Socket.io
- User authentication with JWT
- Typing indicators
- Message status (sent, delivered, read)
- Online/offline status
- Modern UI with Tailwind CSS

