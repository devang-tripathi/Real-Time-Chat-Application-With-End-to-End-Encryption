# 🚀 How to Start Both Servers

## ⚠️ Current Issue
**Error**: "Cannot connect to server. Please make sure the backend server is running on port 5000."

This means the **backend server is not running**.

## ✅ Solution: Start Backend Server

### Method 1: Using PowerShell Script (Easiest)

1. Open PowerShell in the `backend` folder
2. Run:
   ```powershell
   .\start-server.ps1
   ```

### Method 2: Manual Start

1. **Open a NEW terminal window**
2. Navigate to backend:
   ```powershell
   cd backend
   ```
3. Start the server:
   ```powershell
   npm run dev
   ```

### Method 3: Quick Command

Run this in PowerShell from project root:
```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm run dev"
```

## 📺 What You Should See

When backend starts successfully, you'll see:
```
Attempting to connect to MongoDB...
✅ MongoDB Connected Successfully!
   Host: localhost
   Database: e2ee-chat
Server running on port 5000
```

## 🔄 You Need TWO Terminal Windows

### Terminal 1: Backend Server
```powershell
cd backend
npm run dev
```
**Keep this running!** Don't close it.

### Terminal 2: Frontend Server
```powershell
cd frontend
npm run dev
```
**Keep this running too!**

## ✅ Verify Backend is Running

### Test 1: Check Port
```powershell
Test-NetConnection -ComputerName localhost -Port 5000
```
Should show: `TcpTestSucceeded: True`

### Test 2: Health Check
Open in browser: http://localhost:5000/api/health

Should return: `{"status":"OK","message":"Server is running"}`

### Test 3: Check Process
```powershell
Get-Process -Name node
```
Should show Node.js processes running

## 🐛 Troubleshooting

### Problem: "Port 5000 already in use"

**Solution**:
1. Find what's using port 5000:
   ```powershell
   netstat -ano | findstr :5000
   ```

2. Kill the process:
   ```powershell
   taskkill /PID <process_id> /F
   ```

3. Or change port in `backend/.env`:
   ```
   PORT=5001
   ```

### Problem: "MongoDB Connection Error"

**Solution**:
1. Check MongoDB service:
   ```powershell
   Get-Service -Name MongoDB
   ```

2. Start MongoDB if not running:
   ```powershell
   Start-Service -Name MongoDB
   ```

### Problem: "Cannot find module"

**Solution**:
```powershell
cd backend
npm install
```

### Problem: Backend starts but immediately crashes

**Check**:
1. MongoDB is running
2. `.env` file exists in backend folder
3. All dependencies are installed: `npm install`
4. Check backend console for error messages

## 📋 Quick Checklist

- [ ] Backend terminal window is open
- [ ] Running `npm run dev` in backend folder
- [ ] See "Server running on port 5000" message
- [ ] See "MongoDB Connected Successfully!" message
- [ ] Port 5000 test succeeds
- [ ] Health check works: http://localhost:5000/api/health
- [ ] Frontend can now connect (try registration again)

## 🎯 After Backend Starts

1. **Keep the backend terminal open** (don't close it!)
2. **Refresh your browser**
3. **Try registration again** - the error should be gone!

## 💡 Pro Tip: Create a Start Script

Create `start-all.ps1` in project root:

```powershell
# Start Backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; Write-Host 'Backend Server' -ForegroundColor Green; npm run dev"

# Wait a bit
Start-Sleep -Seconds 2

# Start Frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; Write-Host 'Frontend Server' -ForegroundColor Cyan; npm run dev"
```

Then just run: `.\start-all.ps1` to start both servers!

