# Push to GitHub Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Pushing Neuro-Vi to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Repository: https://github.com/DharshiniL2005/Neuro-Vi.git" -ForegroundColor Yellow
Write-Host "Branch: main" -ForegroundColor Yellow
Write-Host "Files: 62 files (9,077 lines)" -ForegroundColor Yellow
Write-Host ""
Write-Host "New Feature: Simplify & Explain This Page" -ForegroundColor Green
Write-Host "- 5 core implementation files" -ForegroundColor White
Write-Host "- 11 documentation files" -ForegroundColor White
Write-Host "- 2 example/test files" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Attempt to push
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host " SUCCESS!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your code has been pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "View it at:" -ForegroundColor Yellow
    Write-Host "https://github.com/DharshiniL2005/Neuro-Vi" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host " AUTHENTICATION REQUIRED" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "The push failed. You need to authenticate." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please read PUSH_TO_GITHUB.md for instructions." -ForegroundColor White
    Write-Host ""
    Write-Host "Quick fix:" -ForegroundColor Cyan
    Write-Host "1. Get a Personal Access Token from:" -ForegroundColor White
    Write-Host "   https://github.com/settings/tokens" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "2. Run this command:" -ForegroundColor White
    Write-Host "   git push https://YOUR_TOKEN@github.com/DharshiniL2005/Neuro-Vi.git main" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host ""
Read-Host "Press Enter to exit"
