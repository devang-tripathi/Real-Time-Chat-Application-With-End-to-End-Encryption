# MongoDB Startup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  MongoDB Connection Fix" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB service exists
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue

if ($mongoService) {
    Write-Host "✅ MongoDB service found!" -ForegroundColor Green
    Write-Host "Current Status: $($mongoService.Status)" -ForegroundColor Cyan
    Write-Host ""
    
    if ($mongoService.Status -eq 'Running') {
        Write-Host "✅ MongoDB is already running!" -ForegroundColor Green
        Write-Host ""
        
        # Test connection
        Write-Host "Testing MongoDB connection..." -ForegroundColor Yellow
        $testResult = Test-NetConnection -ComputerName localhost -Port 27017 -InformationLevel Quiet -WarningAction SilentlyContinue
        if ($testResult) {
            Write-Host "✅ MongoDB is accessible on port 27017!" -ForegroundColor Green
        } else {
            Write-Host "⚠️  MongoDB service is running but port 27017 is not accessible" -ForegroundColor Yellow
        }
    } else {
        Write-Host "⚠️  MongoDB is installed but NOT running" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Attempting to start MongoDB..." -ForegroundColor Yellow
        
        try {
            # Try to start the service
            Start-Service -Name MongoDB -ErrorAction Stop
            Start-Sleep -Seconds 3
            
            # Refresh service status
            $mongoService.Refresh()
            
            if ($mongoService.Status -eq 'Running') {
                Write-Host "✅ MongoDB started successfully!" -ForegroundColor Green
                Write-Host ""
                
                # Test connection
                Write-Host "Testing MongoDB connection..." -ForegroundColor Yellow
                $testResult = Test-NetConnection -ComputerName localhost -Port 27017 -InformationLevel Quiet -WarningAction SilentlyContinue
                if ($testResult) {
                    Write-Host "✅ MongoDB is accessible on port 27017!" -ForegroundColor Green
                } else {
                    Write-Host "⚠️  MongoDB started but port is not accessible yet. Wait a few seconds." -ForegroundColor Yellow
                }
            } else {
                Write-Host "❌ Failed to start MongoDB" -ForegroundColor Red
                Write-Host "Status: $($mongoService.Status)" -ForegroundColor Red
            }
        } catch {
            Write-Host "❌ Error starting MongoDB: $($_.Exception.Message)" -ForegroundColor Red
            Write-Host ""
            Write-Host "Try running this script as Administrator:" -ForegroundColor Yellow
            Write-Host "  1. Right-click PowerShell" -ForegroundColor White
            Write-Host "  2. Select 'Run as Administrator'" -ForegroundColor White
            Write-Host "  3. Run this script again" -ForegroundColor White
            Write-Host ""
            Write-Host "Or manually start MongoDB:" -ForegroundColor Yellow
            Write-Host "  net start MongoDB" -ForegroundColor White
        }
    }
} else {
    Write-Host "❌ MongoDB service not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "MongoDB is not installed on this computer." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To install MongoDB:" -ForegroundColor Cyan
    Write-Host "  1. Download MongoDB Community Server:" -ForegroundColor White
    Write-Host "     https://www.mongodb.com/try/download/community" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "  2. During installation:" -ForegroundColor White
    Write-Host "     - Choose 'Complete' installation" -ForegroundColor White
    Write-Host "     - Check 'Install MongoDB as a Service'" -ForegroundColor White
    Write-Host "     - Service name: MongoDB" -ForegroundColor White
    Write-Host ""
    Write-Host "  3. After installation, run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "Alternative: Use MongoDB Atlas (Cloud - No Installation)" -ForegroundColor Cyan
    Write-Host "  - Sign up: https://www.mongodb.com/cloud/atlas" -ForegroundColor Cyan
    Write-Host "  - Create a free cluster" -ForegroundColor Cyan
    Write-Host "  - Update .env file with Atlas connection string" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# If MongoDB is running, suggest starting the backend
if ($mongoService -and $mongoService.Status -eq 'Running') {
    Write-Host "✅ MongoDB is running! You can now start the backend server." -ForegroundColor Green
    Write-Host ""
    Write-Host "To start the backend server:" -ForegroundColor Cyan
    Write-Host "  cd backend" -ForegroundColor White
    Write-Host "  npm run dev" -ForegroundColor White
    Write-Host ""
}

