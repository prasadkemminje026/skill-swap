$env:Path += ";C:\Program Files\nodejs"

Write-Host "Launching SkillSwap Development Servers..."
Write-Host "1. SERVER (Port 5000/8000)..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "$env:Path += ';C:\Program Files\nodejs'; cd server; npm run dev"

Write-Host "2. CLIENT..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "$env:Path += ';C:\Program Files\nodejs'; cd client; npm run dev"

Write-Host "Done! Two new windows should appear."
