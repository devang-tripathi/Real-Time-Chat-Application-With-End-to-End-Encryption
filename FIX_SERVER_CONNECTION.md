# 🔧 Fix "Cannot Connect to Server" Error

## Problem
You're getting: "Cannot connect to server. Please make sure the backend server is running."

## Solution Steps

### Step 1: Check if Server is Running

Open PowerShell and run:
```powershell
netstat -ano | findstr :5000
```

**If you see output** - server is running but might have issues
**If you see nothing** - server is NOT running

### Step 2: Kill All Node Processes (Clean Start)

Sometimes old processes block the server. Kill them:

```powershell
# Kill all node processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

### Step 3: Start the Server Properly

1. **Open a NEW PowerShell window**
2. **Navigate to backend:**
   ```powershell
   cd C:\Users\Anyone\Desktop\project\backend
   ```

3. **Start the server:**
   ```powershell
   npm run dev
   ```

4. **Wait for these messages:**
   ```
   ✅ Server running on port 5000
   ✅ MongoDB Connected Successfully!
   ```

### Step 4: Verify Server is Running

Open a browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Server is running",
  "port": 5000
}
```

## Common Issues & Fixes

### Issue 1: Port 5000 Already in Use

**Fix:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace <PID> with the number from above)
taskkill /PID <PID> /F

# Or kill all node processes
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
```

### Issue 2: MongoDB Not Running

**Fix:**
```powershell
# Check if MongoDB is running
Get-Service -Name MongoDB

# Start MongoDB
net start MongoDB
```

### Issue 3: Dependencies Not Installed

**Fix:**
```powershell
cd backend
npm install
```

### Issue 4: .env File Missing

**Fix:**
The `.env` file should exist in `backend/` directory with:
```
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=your-secret-key
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

## Quick Fix Script

Run this PowerShell script to fix everything:

```powershell
# Kill all node processes
Write-Host "Stopping all Node processes..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force
Start-Sleep -Seconds 2

# Navigate to backend
Set-Location C:\Users\Anyone\Desktop\project\backend

# Check MongoDB
Write-Host "Checking MongoDB..." -ForegroundColor Cyan
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($mongoService -and $mongoService.Status -ne 'Running') {
    Write-Host "Starting MongoDB..." -ForegroundColor Yellow
    net start MongoDB
}

# Start server
Write-Host "Starting backend server..." -ForegroundColor Green
npm run dev
```

## Verify Everything Works

1. **Backend Health Check:**
   - Open: `http://localhost:5000/api/health`
   - Should see: `{"status":"OK",...}`

2. **Frontend:**
   - Open: `http://localhost:5173`
   - Should see the landing page

3. **Try Login:**
   - Go to login page
   - Enter credentials
   - Should work now!

## Still Not Working?

1. **Check server logs** for error messages
2. **Check MongoDB** is running
3. **Check firewall** isn't blocking port 5000
4. **Restart your computer** to clear all processes
5. **Check antivirus** isn't blocking Node.js

## Manual Test

Test the server manually:
```powershell
# Test health endpoint
curl http://localhost:5000/api/health

# Or in browser
# http://localhost:5000/api/health
```

If this works, the server is running correctly!

