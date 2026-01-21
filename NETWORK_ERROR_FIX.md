# 🔧 Network Error Fix Guide

## ❌ Error: "Network Error"

This error means the frontend cannot connect to the backend API server.

## 🔍 Common Causes

1. **Backend server is not running** (Most Common)
2. **Backend server crashed or stopped**
3. **Wrong API URL configuration**
4. **CORS issues**
5. **Port 5000 is blocked**

## ✅ Quick Fix Steps

### Step 1: Check if Backend is Running

Open a **NEW terminal window** and run:
```powershell
cd backend
npm run dev
```

You should see:
```
Attempting to connect to MongoDB...
✅ MongoDB Connected Successfully!
Server running on port 5000
```

### Step 2: Verify Backend is Accessible

In another terminal, test the connection:
```powershell
curl http://localhost:5000/api/health
```

Or open in browser: http://localhost:5000/api/health

Should return: `{"status":"OK","message":"Server is running"}`

### Step 3: Check Frontend API URL

Make sure frontend is trying to connect to: `http://localhost:5000/api`

Check browser console (F12) for:
```
API Request: POST /auth/register
```

## 🛠️ Detailed Solutions

### Solution 1: Start Backend Server

**Problem**: Backend server is not running

**Fix**:
1. Open a new terminal
2. Navigate to backend folder:
   ```powershell
   cd backend
   ```
3. Start the server:
   ```powershell
   npm run dev
   ```

**Expected Output**:
```
Attempting to connect to MongoDB...
✅ MongoDB Connected Successfully!
   Host: localhost
   Database: e2ee-chat
Server running on port 5000
```

### Solution 2: Check Port 5000

**Problem**: Port 5000 is already in use

**Fix**:
1. Find what's using port 5000:
   ```powershell
   netstat -ano | findstr :5000
   ```

2. Kill the process if needed:
   ```powershell
   taskkill /PID <process_id> /F
   ```

3. Or change the port in `backend/.env`:
   ```
   PORT=5001
   ```

4. Update frontend API URL in `frontend/.env`:
   ```
   VITE_API_URL=http://localhost:5001/api
   ```

### Solution 3: Verify Environment Variables

**Check backend/.env**:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=<your-secret>
FRONTEND_URL=http://localhost:5173
```

**Check frontend/.env** (optional, has defaults):
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

### Solution 4: Check CORS Configuration

**Problem**: CORS blocking requests

**Fix**: Verify `backend/server.js` has:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
```

### Solution 5: Check MongoDB Connection

**Problem**: Backend crashes due to MongoDB connection failure

**Fix**:
1. Make sure MongoDB is running:
   ```powershell
   Get-Service -Name MongoDB
   ```

2. If not running:
   ```powershell
   Start-Service -Name MongoDB
   ```

3. Check MongoDB connection in backend console

## 🧪 Test Connection

### Test 1: Backend Health Check
```powershell
# In PowerShell
Invoke-WebRequest -Uri http://localhost:5000/api/health
```

### Test 2: Browser Test
Open: http://localhost:5000/api/health

Should see: `{"status":"OK","message":"Server is running"}`

### Test 3: Frontend Console
1. Open browser (F12)
2. Go to Console tab
3. Try to register
4. Check for error messages

## 📋 Checklist

- [ ] Backend server is running (`npm run dev` in backend folder)
- [ ] MongoDB is running (`Get-Service -Name MongoDB`)
- [ ] Port 5000 is accessible
- [ ] Backend shows "Server running on port 5000"
- [ ] Backend shows "MongoDB Connected Successfully!"
- [ ] Health check works: http://localhost:5000/api/health
- [ ] Frontend can reach backend (check browser console)

## 🚀 Quick Start Commands

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend (if not running):**
```powershell
cd frontend
npm run dev
```

**Browser:**
- Frontend: http://localhost:5173
- Backend Health: http://localhost:5000/api/health

## 🆘 Still Having Issues?

1. **Check Backend Console**: Look for error messages
2. **Check Browser Console**: F12 → Console tab
3. **Check Network Tab**: F12 → Network tab → Look for failed requests
4. **Verify Ports**: Make sure nothing else is using port 5000
5. **Restart Everything**: 
   - Stop backend (Ctrl+C)
   - Restart backend
   - Refresh browser

## 💡 Pro Tip

Keep **two terminal windows open**:
- **Terminal 1**: Backend server (`cd backend && npm run dev`)
- **Terminal 2**: Frontend server (`cd frontend && npm run dev`)

Both should be running simultaneously!

