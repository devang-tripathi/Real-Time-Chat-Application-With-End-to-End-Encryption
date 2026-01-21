# Backend Server Startup Script
Write-Host "🚀 Starting E2EE Chat Backend Server..." -ForegroundColor Green
Write-Host ""

# Change to backend directory
Set-Location $PSScriptRoot

# Check if .env file exists
if (-not (Test-Path ".env")) {
    Write-Host "⚠️  .env file not found. Creating it..." -ForegroundColor Yellow
    $envContent = @"
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=$([System.Guid]::NewGuid().ToString().Replace('-','') + [System.Guid]::NewGuid().ToString().Replace('-',''))
PORT=5000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
"@
    $envContent | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "✅ .env file created" -ForegroundColor Green
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Check if MongoDB is running (optional check)
Write-Host "🔍 Checking MongoDB connection..." -ForegroundColor Cyan
try {
    $mongoProcess = Get-Process -Name mongod -ErrorAction SilentlyContinue
    if ($mongoProcess) {
        Write-Host "✅ MongoDB process found" -ForegroundColor Green
    } else {
        Write-Host "⚠️  MongoDB process not found. Make sure MongoDB is running." -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠️  Could not check MongoDB status" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🌟 Starting server..." -ForegroundColor Green
Write-Host "   Server will run on: http://localhost:5000" -ForegroundColor Cyan
Write-Host "   Health check: http://localhost:5000/api/health" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Start the server
$env:NODE_ENV = "development"
npm run dev
