# 🚀 Start MongoDB - Quick Guide

## ✅ Problem Found
MongoDB is **installed** but **NOT running**. That's why you're getting the connection error.

## 🔧 Solution: Start MongoDB

### Option 1: Using PowerShell as Administrator (Recommended)

1. **Right-click on PowerShell** → **Run as Administrator**
2. **Run this command:**
   ```powershell
   net start MongoDB
   ```
3. **You should see:**
   ```
   The MongoDB Server (MongoDB) service was started successfully.
   ```

### Option 2: Using Services Window

1. **Press `Win + R`** to open Run dialog
2. **Type:** `services.msc` and press Enter
3. **Find:** "MongoDB Server (MongoDB)" or just "MongoDB"
4. **Right-click** → **Start**
5. **Wait for it to start**

### Option 3: Using the Script I Created

1. **Right-click on PowerShell** → **Run as Administrator**
2. **Navigate to project folder:**
   ```powershell
   cd C:\Users\Anyone\Desktop\project
   ```
3. **Run the script:**
   ```powershell
   .\start-mongodb.ps1
   ```

## ✅ Verify MongoDB is Running

After starting MongoDB, verify it's running:

```powershell
Get-Service -Name MongoDB
```

You should see:
```
Status: Running
```

## 🎯 After MongoDB Starts

1. **MongoDB is running** ✅
2. **Start the backend server:**
   ```powershell
   cd backend
   npm run dev
   ```
3. **You should now see:**
   ```
   ✅ MongoDB Connected Successfully!
   ✅ Server running on port 5000
   ```

## 🆘 If MongoDB Won't Start

### Issue: "Access Denied"
**Fix:** Make sure you're running PowerShell as Administrator

### Issue: "Service cannot be started"
**Fix:** Check MongoDB logs:
- Location: `C:\Program Files\MongoDB\Server\<version>\log\mongod.log`
- Look for error messages

### Issue: MongoDB keeps stopping
**Fix:** 
1. Check if MongoDB data directory exists
2. Check if port 27017 is available
3. Check MongoDB configuration file

## 🔄 Quick Start Script

I've created a script to help you start MongoDB easily:

**File:** `start-mongodb.ps1`

**To use it:**
1. Right-click PowerShell → Run as Administrator
2. Navigate to project folder
3. Run: `.\start-mongodb.ps1`

## ✅ Success Checklist

- [ ] MongoDB service is running
- [ ] Backend server can connect to MongoDB
- [ ] You see "✅ MongoDB Connected Successfully!" in backend logs
- [ ] Backend server is running on port 5000
- [ ] Frontend can connect to backend
- [ ] Login works!

---

**Important:** MongoDB must be running before you start the backend server!

