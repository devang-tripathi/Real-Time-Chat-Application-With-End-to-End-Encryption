# How to Start the Backend Server

## Quick Start

1. **Open a terminal/PowerShell window**
2. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Wait for the server to start** - You should see:
   ```
   ✅ Server running on port 5000
   ✅ MongoDB Connected Successfully!
   ```

## Verify Server is Running

1. **Check the health endpoint:**
   - Open browser and go to: `http://localhost:5000/api/health`
   - Or use curl: `curl http://localhost:5000/api/health`

2. **You should see:**
   ```json
   {
     "status": "OK",
     "message": "Server is running",
     "timestamp": "...",
     "port": 5000
   }
   ```

## Troubleshooting

### Port 5000 Already in Use

If you get an error that port 5000 is already in use:

1. **Find the process using port 5000:**
   ```bash
   netstat -ano | findstr :5000
   ```

2. **Kill the process:**
   ```bash
   taskkill /PID <PID> /F
   ```
   (Replace `<PID>` with the process ID from step 1)

3. **Or change the port in `.env` file:**
   ```
   PORT=5001
   ```

### MongoDB Not Connected

If you see MongoDB connection errors:

1. **Make sure MongoDB is running:**
   ```bash
   # Check if MongoDB service is running
   Get-Service -Name MongoDB
   ```

2. **Start MongoDB if it's not running:**
   ```bash
   # Start MongoDB service
   net start MongoDB
   ```

3. **Check MongoDB connection string in `.env` file:**
   ```
   MONGODB_URI=mongodb://localhost:27017/e2ee-chat
   ```

### Dependencies Not Installed

If you get module not found errors:

1. **Install dependencies:**
   ```bash
   npm install
   ```

### Environment Variables Missing

If you get JWT_SECRET or other env variable errors:

1. **Create `.env` file in backend directory:**
   ```bash
   cd backend
   .\create-env.ps1
   ```

2. **Or manually create `.env` file with:**
   ```
   MONGODB_URI=mongodb://localhost:27017/e2ee-chat
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   ```

## Running in Background

To run the server in the background (Windows PowerShell):

```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"
```

## Stopping the Server

1. **Press `Ctrl+C` in the terminal where the server is running**
2. **Or close the terminal window**

## Auto-Start Script

You can create a script to automatically start the server:

**`start-backend.ps1`** (in project root):
```powershell
cd backend
npm run dev
```

Then run:
```bash
.\start-backend.ps1
```

## Check Server Status

To check if the server is running:

```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Or test the health endpoint
curl http://localhost:5000/api/health
```

## Next Steps

Once the server is running:

1. ✅ Server should be accessible at `http://localhost:5000`
2. ✅ Frontend can connect to backend at `http://localhost:5000/api`
3. ✅ Try logging in from the frontend
4. ✅ Check backend logs for any errors

## Common Issues

### "Cannot connect to server" Error

1. **Check if backend server is running:**
   ```bash
   netstat -ano | findstr :5000
   ```

2. **Check backend logs for errors**

3. **Verify CORS settings in `backend/server.js`**

4. **Check if firewall is blocking port 5000**

### "MongoDB connection failed"

1. **Verify MongoDB is running**
2. **Check MongoDB connection string**
3. **Verify MongoDB is accessible on port 27017**

### "JWT_SECRET not set"

1. **Create `.env` file with JWT_SECRET**
2. **Restart the server**

## Support

If you continue to have issues:

1. Check backend console logs
2. Check MongoDB connection
3. Verify all environment variables are set
4. Check firewall settings
5. Verify port 5000 is not blocked
