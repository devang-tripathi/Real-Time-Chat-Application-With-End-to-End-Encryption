# 🚀 How to Start MongoDB (Admin Required)

## ❌ Problem
You're getting: **"Access is denied"** when trying to start MongoDB.

This is because MongoDB requires **Administrator privileges** to start.

## ✅ Solution: 3 Easy Ways

### **Method 1: Double-Click the Batch File (EASIEST)**

1. **Go to your project folder:** `C:\Users\Anyone\Desktop\project`
2. **Double-click:** `start-mongodb-admin.bat`
3. **Click "Yes" when Windows asks for permission**
4. **MongoDB will start automatically!**

That's it! MongoDB should now be running.

---

### **Method 2: Run PowerShell Script as Admin**

1. **Right-click on:** `start-mongodb-admin.ps1`
2. **Select:** "Run with PowerShell"
3. **Click "Yes" when Windows asks for permission**
4. **MongoDB will start automatically!**

---

### **Method 3: Manual Start (Services Window)**

1. **Press `Win + R`** (Windows key + R)
2. **Type:** `services.msc` and press Enter
3. **Find:** "MongoDB Server (MongoDB)" in the list
4. **Right-click** on it
5. **Click:** "Start"
6. **Wait for it to start** (Status will change to "Running")

---

### **Method 4: PowerShell as Administrator**

1. **Right-click on PowerShell** → **Run as Administrator**
2. **Click "Yes" when Windows asks for permission**
3. **Navigate to project folder:**
   ```powershell
   cd C:\Users\Anyone\Desktop\project
   ```
4. **Run:**
   ```powershell
   net start MongoDB
   ```

---

## ✅ Verify MongoDB is Running

After starting MongoDB, verify it's running:

```powershell
Get-Service -Name MongoDB
```

You should see:
```
Status: Running
```

---

## 🎯 After MongoDB Starts

1. ✅ **MongoDB is running**
2. ✅ **Go back to your backend server window**
3. ✅ **Restart the backend server:**
   ```powershell
   cd backend
   npm run dev
   ```
4. ✅ **You should now see:**
   ```
   ✅ MongoDB Connected Successfully!
   ✅ Server running on port 5000
   ```

---

## 🆘 Still Having Issues?

### Issue: "MongoDB service not found"
**Solution:** MongoDB is not installed. Install it from:
- https://www.mongodb.com/try/download/community
- Make sure to install as a Windows Service

### Issue: "Cannot start MongoDB"
**Solution:** 
1. Check MongoDB logs: `C:\Program Files\MongoDB\Server\<version>\log\mongod.log`
2. Check if port 27017 is available
3. Verify MongoDB data directory exists

### Issue: "Access denied" even with Admin
**Solution:**
1. Make sure you're actually running as Administrator
2. Check Windows User Account Control (UAC) settings
3. Try Method 3 (Services Window) instead

---

## 📝 Quick Checklist

- [ ] MongoDB service exists (if not, install MongoDB)
- [ ] Run startup script as Administrator
- [ ] MongoDB service is running
- [ ] Backend server can connect to MongoDB
- [ ] You see "✅ MongoDB Connected Successfully!" in backend logs

---

## 🎉 Success!

Once MongoDB is running:
1. ✅ Backend server can connect
2. ✅ No more connection errors
3. ✅ You can use the app!

---

**Remember:** MongoDB must be running before starting the backend server!

**Easiest way:** Just double-click `start-mongodb-admin.bat` and click "Yes" when prompted!

