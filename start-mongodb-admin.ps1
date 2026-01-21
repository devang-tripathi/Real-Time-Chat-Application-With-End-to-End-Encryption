# MongoDB Startup Script with Admin Privileges
# This script will request Administrator privileges if needed

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Starting MongoDB (Admin Required)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "⚠️  This script requires Administrator privileges." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Requesting Administrator privileges..." -ForegroundColor Cyan
    Write-Host ""
    
    # Re-run this script as Administrator
    $scriptPath = $MyInvocation.MyCommand.Path
    Start-Process powershell -ArgumentList "-ExecutionPolicy Bypass -File `"$scriptPath`"" -Verb RunAs
    exit
}

Write-Host "✅ Running as Administrator" -ForegroundColor Green
Write-Host ""

# Check if MongoDB service exists
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue

if ($mongoService) {
    Write-Host "✅ MongoDB service found" -ForegroundColor Green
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
        Write-Host "Starting MongoDB..." -ForegroundColor Yellow
        Write-Host ""
        
        try {
            Start-Service -Name MongoDB -ErrorAction Stop
            Start-Sleep -Seconds 3
            
            # Refresh service status
            $mongoService.Refresh()
            
            if ($mongoService.Status -eq 'Running') {
                Write-Host "✅ MongoDB started successfully!" -ForegroundColor Green
                Write-Host ""
                
                # Test connection
                Write-Host "Testing MongoDB connection..." -ForegroundColor Yellow
                Start-Sleep -Seconds 2
                $testResult = Test-NetConnection -ComputerName localhost -Port 27017 -InformationLevel Quiet -WarningAction SilentlyContinue
                if ($testResult) {
                    Write-Host "✅ MongoDB is accessible on port 27017!" -ForegroundColor Green
                } else {
                    Write-Host "⚠️  MongoDB started but port may not be accessible yet. Wait a few seconds." -ForegroundColor Yellow
                }
                
                Write-Host ""
                Write-Host "========================================" -ForegroundColor Cyan
                Write-Host "  MongoDB is Running!" -ForegroundColor Green
                Write-Host "========================================" -ForegroundColor Cyan
                Write-Host ""
                Write-Host "You can now start your backend server:" -ForegroundColor Cyan
                Write-Host "  cd backend" -ForegroundColor White
                Write-Host "  npm run dev" -ForegroundColor White
                Write-Host ""
            } else {
                Write-Host "❌ Failed to start MongoDB" -ForegroundColor Red
                Write-Host "Status: $($mongoService.Status)" -ForegroundColor Red
            }
        } catch {
            Write-Host "❌ Error starting MongoDB: $($_.Exception.Message)" -ForegroundColor Red
            Write-Host ""
            Write-Host "Please check:" -ForegroundColor Yellow
            Write-Host "  1. MongoDB is properly installed" -ForegroundColor White
            Write-Host "  2. Check MongoDB logs for errors" -ForegroundColor White
            Write-Host "  3. Verify MongoDB data directory exists" -ForegroundColor White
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
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

