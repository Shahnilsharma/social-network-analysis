Write-Host "=== Setting up Backend ===" -ForegroundColor Cyan
Set-Location backend

# Check for Python
if (Get-Command "python" -ErrorAction SilentlyContinue) {
    $python = "python"
} elseif (Get-Command "python3" -ErrorAction SilentlyContinue) {
    $python = "python3"
} else {
    Write-Error "Python not found. Please install Python."
    exit 1
}

Write-Host "Using Python: $python" -ForegroundColor Gray
& $python -m pip install -r requirements.txt
& $python -m pip install pytest httpx

Write-Host "`n=== Running Backend Tests ===" -ForegroundColor Cyan
& $python -m pytest
if ($LASTEXITCODE -ne 0) {
    Write-Error "Backend tests failed!"
    exit $LASTEXITCODE
}

Set-Location ..

Write-Host "`n=== Setting up Frontend ===" -ForegroundColor Cyan
Set-Location frontend

# Check for NPM
if (-not (Get-Command "npm" -ErrorAction SilentlyContinue)) {
    Write-Error "npm not found. Please install Node.js."
    exit 1
}

cmd /c "npm install"
cmd /c "npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event"

Write-Host "`n=== Running Frontend Tests ===" -ForegroundColor Cyan
cmd /c "npm test -- --run"
if ($LASTEXITCODE -ne 0) {
    Write-Error "Frontend tests failed!"
    exit $LASTEXITCODE
}

Set-Location ..
Write-Host "`n=== ALL TESTS PASSED SUCCESSFULLY ===" -ForegroundColor Green
