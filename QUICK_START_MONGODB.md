# 🚀 Quick Start: MongoDB Connection

## ✅ Current Status
- **MongoDB Service**: ✅ Running
- **.env File**: ✅ Created
- **Connection String**: ✅ Configured

## 📝 What's Already Done

1. ✅ MongoDB is installed and running
2. ✅ `.env` file created in `backend` folder
3. ✅ Connection string configured: `mongodb://localhost:27017/e2ee-chat`
4. ✅ JWT_SECRET generated automatically

## 🎯 Next Steps (Just 2 Steps!)

### Step 1: Start Backend Server
Open a terminal and run:
```powershell
cd backend
npm run dev
```

You should see:
```
Attempting to connect to MongoDB...
MongoDB URI: mongodb://localhost:27017/e2ee-chat
✅ MongoDB Connected Successfully!
   Host: localhost
   Database: e2ee-chat
Server running on port 5000
```

### Step 2: Test Registration
1. Open your browser: `http://localhost:5173`
2. Click "Get Started" or "Sign Up"
3. Fill in the registration form
4. Submit - it should work now! ✅

## 🔍 Verify Connection

### Check Backend Console
When you start the backend, you should see:
- ✅ "MongoDB Connected Successfully!" message
- ✅ Server running on port 5000

### If You See Errors:

#### Error: "MongoServerSelectionError"
**Solution**: 
1. Make sure MongoDB service is running:
   ```powershell
   Get-Service -Name MongoDB
   ```

2. If not running, start it:
   ```powershell
   Start-Service -Name MongoDB
   ```

#### Error: "Connection timeout"
**Solution**:
1. Check if MongoDB is on port 27017
2. Check firewall settings
3. Try restarting MongoDB service:
   ```powershell
   Restart-Service -Name MongoDB
   ```

## 📋 MongoDB Connection Details

**Connection String**: `mongodb://localhost:27017/e2ee-chat`
- **Host**: localhost
- **Port**: 27017 (MongoDB default)
- **Database**: e2ee-chat (created automatically)

## 🎉 That's It!

Once you see "MongoDB Connected Successfully!" in your backend console, you're ready to go! Try registering a user to test the full flow.

## 💡 Optional: View Your Data

Download **MongoDB Compass** (free GUI):
1. Download: https://www.mongodb.com/try/download/compass
2. Connect to: `mongodb://localhost:27017`
3. View your `e2ee-chat` database and collections

## 🆘 Need Help?

Check the backend console for detailed error messages. The improved error handling will tell you exactly what's wrong!

