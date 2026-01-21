# 🔧 Fix MongoDB Connection Error

## Problem
You're getting this error:
```
❌ MongoDB Connection Error: connect ECONNREFUSED ::1:27017, connect ECONNREFUSED 127.0.0.1:27017
```

This means MongoDB is **not running** on your computer.

## Solution

### Step 1: Check if MongoDB is Installed

Run this in PowerShell:
```powershell
Get-Service -Name *mongo*
```

**If you see MongoDB service:** Go to Step 2
**If you see nothing:** MongoDB is not installed - Go to Step 4

### Step 2: Start MongoDB Service

If MongoDB is installed but not running:

```powershell
# Check MongoDB service status
Get-Service -Name MongoDB

# Start MongoDB service
net start MongoDB

# Or using PowerShell
Start-Service -Name MongoDB
```

### Step 3: Verify MongoDB is Running

```powershell
# Check if MongoDB is running
Get-Service -Name MongoDB

# Check if port 27017 is open
Test-NetConnection -ComputerName localhost -Port 27017
```

You should see:
- Status: **Running**
- Port 27017: **Open**

### Step 4: Install MongoDB (If Not Installed)

If MongoDB is not installed, you need to install it:

#### Option A: Install MongoDB Community Server

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Download and install

2. **During installation:**
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Service name: MongoDB
   - Run service as: Network Service user

3. **Verify installation:**
   ```powershell
   Get-Service -Name MongoDB
   ```

4. **Start MongoDB:**
   ```powershell
   net start MongoDB
   ```

#### Option B: Install MongoDB Using Chocolatey (Easier)

If you have Chocolatey installed:

```powershell
# Install MongoDB
choco install mongodb

# Start MongoDB service
net start MongoDB
```

#### Option C: Use MongoDB Atlas (Cloud - No Installation)

If you don't want to install MongoDB locally:

1. **Sign up for MongoDB Atlas:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Create a free account
   - Create a free cluster

2. **Get connection string:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

3. **Update .env file:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/e2ee-chat?retryWrites=true&w=majority
   ```

### Step 5: Restart Backend Server

After MongoDB is running:

1. **Stop the backend server** (Ctrl+C in the server window)
2. **Start it again:**
   ```powershell
   cd backend
   npm run dev
   ```

You should now see:
```
✅ MongoDB Connected Successfully!
✅ Server running on port 5000
```

## Quick Fix Script

Run this PowerShell script to automatically start MongoDB:

```powershell
# Check if MongoDB service exists
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue

if ($mongoService) {
    Write-Host "MongoDB service found!" -ForegroundColor Green
    
    if ($mongoService.Status -eq 'Running') {
        Write-Host "MongoDB is already running!" -ForegroundColor Green
    } else {
        Write-Host "Starting MongoDB..." -ForegroundColor Yellow
        try {
            Start-Service -Name MongoDB
            Write-Host "✅ MongoDB started successfully!" -ForegroundColor Green
        } catch {
            Write-Host "❌ Failed to start MongoDB. Try running as Administrator." -ForegroundColor Red
            Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
        }
    }
} else {
    Write-Host "❌ MongoDB service not found!" -ForegroundColor Red
    Write-Host "MongoDB is not installed on this computer." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please install MongoDB:" -ForegroundColor Cyan
    Write-Host "1. Download from: https://www.mongodb.com/try/download/community" -ForegroundColor White
    Write-Host "2. Install MongoDB Community Server" -ForegroundColor White
    Write-Host "3. Make sure to install as a service" -ForegroundColor White
    Write-Host "4. Run this script again" -ForegroundColor White
}
```

## Verify MongoDB is Working

1. **Check service status:**
   ```powershell
   Get-Service -Name MongoDB
   ```
   Should show: **Status: Running**

2. **Test connection:**
   ```powershell
   Test-NetConnection -ComputerName localhost -Port 27017
   ```
   Should show: **TcpTestSucceeded: True**

3. **Check backend logs:**
   Should show: **✅ MongoDB Connected Successfully!**

## Common Issues

### Issue: "Access Denied" when starting MongoDB

**Fix:** Run PowerShell as Administrator
```powershell
# Right-click PowerShell -> Run as Administrator
net start MongoDB
```

### Issue: MongoDB service won't start

**Fix:** Check MongoDB logs
```powershell
# MongoDB logs are usually in:
# C:\Program Files\MongoDB\Server\<version>\log\mongod.log
```

### Issue: Port 27017 is already in use

**Fix:** Find what's using the port
```powershell
netstat -ano | findstr :27017
# Kill the process using the port
taskkill /PID <PID> /F
```

## Alternative: Use MongoDB Atlas (Cloud)

If you can't install MongoDB locally, use MongoDB Atlas (free tier):

1. Sign up at: https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `.env` file with Atlas connection string
5. No local installation needed!

## After MongoDB is Running

1. ✅ MongoDB service is running
2. ✅ Port 27017 is open
3. ✅ Backend server can connect
4. ✅ Server shows "✅ MongoDB Connected Successfully!"
5. ✅ You can now use the app!

---

**Remember:** MongoDB must be running for the backend server to work!

