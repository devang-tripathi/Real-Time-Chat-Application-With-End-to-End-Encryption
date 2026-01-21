# PowerShell script to create .env file for backend

$envContent = @"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/e2ee-chat
JWT_SECRET=$(New-Guid).ToString().Replace('-', '') + $(New-Guid).ToString().Replace('-', '')
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
"@

$envPath = Join-Path $PSScriptRoot ".env"

if (Test-Path $envPath) {
    Write-Host "⚠️  .env file already exists at: $envPath"
    $response = Read-Host "Do you want to overwrite it? (y/n)"
    if ($response -ne "y") {
        Write-Host "❌ Aborted. Existing .env file preserved."
        exit
    }
}

try {
    $envContent | Out-File -FilePath $envPath -Encoding UTF8 -NoNewline
    Write-Host "✅ .env file created successfully at: $envPath"
    Write-Host ""
    Write-Host "Contents:"
    Write-Host $envContent
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Keep your JWT_SECRET secure and never commit it to git!"
} catch {
    Write-Host "❌ Error creating .env file: $_"
    exit 1
}

