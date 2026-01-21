# MongoDB Setup Guide

## MongoDB is Installed and Running! ✅

Your MongoDB service is running. Now let's configure the connection.

## Step 1: Create Backend Environment File

Create a `.env` file in the `backend` folder with the following content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars-random
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## Step 2: MongoDB Connection String Options

### Option A: Local MongoDB (Default)
```
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
```

### Option B: MongoDB with Authentication
If your MongoDB has authentication enabled:
```
MONGODB_URI=mongodb://username:password@localhost:27017/e2ee-chat
```

### Option C: MongoDB Atlas (Cloud)
If using MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/e2ee-chat?retryWrites=true&w=majority
```

## Step 3: Verify MongoDB Connection

1. **Check MongoDB Service Status:**
   ```powershell
   Get-Service -Name MongoDB
   ```
   Should show "Running"

2. **Test Connection:**
   Start your backend server and check the console for:
   ```
   MongoDB Connected: localhost
   ```

## Step 4: Create Database (Automatic)

The database `e2ee-chat` will be created automatically when you first run the application.

## Troubleshooting

### MongoDB Service Not Running
```powershell
# Start MongoDB service
Start-Service -Name MongoDB
```

### MongoDB Not on Default Port
Check your MongoDB configuration file (usually at `C:\Program Files\MongoDB\Server\<version>\bin\mongod.cfg`) and update the port in `.env` file.

### Connection Refused
1. Check if MongoDB is running: `Get-Service -Name MongoDB`
2. Check if port 27017 is open: `Test-NetConnection -ComputerName localhost -Port 27017`
3. Check MongoDB logs for errors

### Permission Issues
Make sure the MongoDB service has proper permissions to access the data directory.

## Using MongoDB Compass (Optional GUI)

You can download MongoDB Compass to view your database:
1. Download from: https://www.mongodb.com/try/download/compass
2. Connect using: `mongodb://localhost:27017`
3. View the `e2ee-chat` database and collections

## Collections Created Automatically

The following collections will be created automatically:
- `users` - User accounts
- `messages` - Encrypted messages
- `sessions` - User sessions

## Next Steps

1. Create the `.env` file in the backend folder
2. Start the backend server: `cd backend && npm run dev`
3. Check for "MongoDB Connected" message in the console
4. Try registering a user to test the connection

