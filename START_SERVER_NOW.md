# ⚡ START BACKEND SERVER NOW

## 🚀 Quick Steps to Start Backend Server

### Step 1: Open PowerShell or Command Prompt

### Step 2: Navigate to Backend Directory
```bash
cd C:\Users\Anyone\Desktop\project\backend
```

### Step 3: Start the Server
```bash
npm run dev
```

### Step 4: Wait for This Message
You should see:
```
✅ Server running on port 5000
✅ MongoDB Connected Successfully!
   Health check: http://localhost:5000/api/health
   API base URL: http://localhost:5000/api
```

## ✅ Verify Server is Running

Open a browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "...",
  "port": 5000
}
```

## 🔧 If Server Doesn't Start

### Check 1: Are Dependencies Installed?
```bash
cd backend
npm install
```

### Check 2: Is Port 5000 Available?
```bash
netstat -ano | findstr :5000
```
If something is using port 5000, kill it:
```bash
taskkill /PID <PID> /F
```

### Check 3: Is MongoDB Running?
```bash
Get-Service -Name MongoDB
```
If not running, start it:
```bash
net start MongoDB
```

### Check 4: Does .env File Exist?
```bash
cd backend
if (Test-Path ".env") {
    Write-Host ".env exists"
} else {
    Write-Host ".env missing - create it"
}
```

If missing, create `.env` file in `backend/` directory with:
```
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

## 🎯 Once Server is Running

1. **Keep the server window open** (don't close it)
2. **Open your browser** and go to `http://localhost:5173`
3. **Try logging in** - it should work now!

## 📝 Alternative: Use the Startup Script

1. Double-click `backend/start-server.bat`
2. Or run: `backend/start-server.ps1` in PowerShell

## 🆘 Still Having Issues?

1. **Check the server console** for error messages
2. **Check MongoDB** is running
3. **Check port 5000** is not blocked by firewall
4. **Check .env file** exists and has correct values
5. **Restart your computer** if nothing else works

## ✨ Quick Test

After starting the server, test it:
```bash
curl http://localhost:5000/api/health
```

Or open in browser: `http://localhost:5000/api/health`

---

**Remember:** Keep the server window open while using the app!

