@echo off
echo ========================================
echo Flappy Bird - 4 Controls
echo ========================================
echo.
echo Choose how to run the game:
echo.
echo 1. Open in browser (no server needed)
echo 2. Start Flask server and open game
echo 3. Install Python dependencies first
echo.
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo Opening game in browser...
    start index.html
    echo Game opened! Press any key to exit.
    pause
) else if "%choice%"=="2" (
    echo Starting Flask server...
    echo Game will be available at: http://localhost:5000
    echo Press Ctrl+C to stop the server
    echo.
    python server.py
) else if "%choice%"=="3" (
    echo Installing Python dependencies...
    pip install -r requirements.txt
    echo.
    echo Dependencies installed! Now you can run option 2.
    pause
) else (
    echo Invalid choice. Please run the script again.
    pause
)
