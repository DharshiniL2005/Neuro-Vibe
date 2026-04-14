@echo off
echo ========================================
echo  Pushing Neuro-Vi to GitHub
echo ========================================
echo.
echo Repository: https://github.com/DharshiniL2005/Neuro-Vi.git
echo Branch: main
echo Files: 62 files (9,077 lines)
echo.
echo New Feature: Simplify & Explain This Page
echo - 5 core implementation files
echo - 11 documentation files
echo - 2 example/test files
echo.
echo ========================================
echo.

git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo  SUCCESS! 
    echo ========================================
    echo.
    echo Your code has been pushed to GitHub!
    echo.
    echo View it at:
    echo https://github.com/DharshiniL2005/Neuro-Vi
    echo.
) else (
    echo.
    echo ========================================
    echo  AUTHENTICATION REQUIRED
    echo ========================================
    echo.
    echo The push failed. You need to authenticate.
    echo.
    echo Please read PUSH_TO_GITHUB.md for instructions.
    echo.
    echo Quick fix:
    echo 1. Get a Personal Access Token from:
    echo    https://github.com/settings/tokens
    echo.
    echo 2. Run this command:
    echo    git push https://YOUR_TOKEN@github.com/DharshiniL2005/Neuro-Vi.git main
    echo.
)

echo.
pause
