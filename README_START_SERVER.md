# 🚀 HOW TO START THE BACKEND SERVER

## ✅ EASIEST WAY - Double-Click the File

1. **Go to the project folder:** `C:\Users\Anyone\Desktop\project`
2. **Double-click:** `START_BACKEND_SERVER.bat`
3. **Wait for:** "✅ Server running on port 5000"
4. **Keep the window open!**

That's it! The server is now running.

## 🔍 Verify Server is Running

Open your browser and go to:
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

## 🎯 After Server Starts

1. ✅ **Keep the server window open** (don't close it!)
2. ✅ **Open your browser** and go to: `http://localhost:5173`
3. ✅ **Try logging in** - it should work now!

## ⚠️ If Server Doesn't Start

### Check 1: MongoDB is Running
```powershell
Get-Service -Name MongoDB
```

If not running:
```powershell
net start MongoDB
```

### Check 2: Port 5000 is Free
```powershell
netstat -ano | findstr :5000
```

If something is using it, kill it:
```powershell
# Find the PID (process ID) from the command above
taskkill /PID <PID> /F
```

### Check 3: Dependencies are Installed
```powershell
cd backend
npm install
```

## 📝 Manual Start (Alternative)

If the batch file doesn't work:

1. **Open PowerShell**
2. **Run these commands:**
   ```powershell
   cd C:\Users\Anyone\Desktop\project\backend
   npm run dev
   ```

## 🆘 Still Having Issues?

1. **Check the server window** for error messages
2. **Make sure MongoDB is running**
3. **Check if port 5000 is blocked by firewall**
4. **Restart your computer** to clear all processes

## ✅ Success Checklist

- [ ] Server window shows "✅ Server running on port 5000"
- [ ] Browser can access `http://localhost:5000/api/health`
- [ ] Frontend can connect (no more "Cannot connect to server" error)
- [ ] Login works!

---

**Remember:** The server must be running for the frontend to work!
**Keep the server window open while using the app!**

