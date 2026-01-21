# 🚀 Quick Start Guide

## Start Backend Server

### Option 1: Using PowerShell Script (Recommended)
1. Open PowerShell
2. Navigate to backend directory:
   ```powershell
   cd backend
   ```
3. Run the startup script:
   ```powershell
   .\start-server.ps1
   ```

### Option 2: Using Batch File
1. Double-click `backend/start-server.bat`
2. Or run from command prompt:
   ```cmd
   cd backend
   start-server.bat
   ```

### Option 3: Manual Start
1. Open terminal/PowerShell
2. Navigate to backend directory:
   ```bash
   cd backend
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## Start Frontend

1. Open a NEW terminal/PowerShell window
2. Navigate to frontend directory:
   ```bash
   cd frontend
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

## Verify Everything is Running

### Backend
- Open browser and go to: `http://localhost:5000/api/health`
- You should see: `{"status":"OK","message":"Server is running",...}`

### Frontend
- Open browser and go to: `http://localhost:5173`
- You should see the landing page

## Common Issues

### Backend won't start
1. Check if port 5000 is available:
   ```bash
   netstat -ano | findstr :5000
   ```
2. Kill any process using port 5000:
   ```bash
   taskkill /PID <PID> /F
   ```
3. Make sure MongoDB is running
4. Check if `.env` file exists in backend directory

### Frontend can't connect to backend
1. Make sure backend is running on port 5000
2. Check backend logs for errors
3. Verify CORS settings in `backend/server.js`
4. Check browser console for errors (F12)

### MongoDB connection failed
1. Make sure MongoDB is running:
   ```bash
   Get-Service -Name MongoDB
   ```
2. Start MongoDB if needed:
   ```bash
   net start MongoDB
   ```
3. Check MongoDB connection string in `.env` file

## Need Help?

1. Check `START_BACKEND.md` for detailed backend setup
2. Check `LOGIN_FIX_SUMMARY.md` for login issues
3. Check backend console logs for errors
4. Check frontend browser console (F12) for errors

## Next Steps

Once both servers are running:
1. ✅ Backend: `http://localhost:5000`
2. ✅ Frontend: `http://localhost:5173`
3. ✅ Try logging in
4. ✅ Start chatting!

