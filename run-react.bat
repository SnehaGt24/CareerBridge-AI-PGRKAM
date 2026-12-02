@echo off
setlocal
cd /d %~dp0

echo ================================================
echo       CareerBridge AI - Unified Application
echo ================================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not in PATH.
  echo Install Node.js LTS, reopen PowerShell, and try again.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm is not available in PATH.
  pause
  exit /b 1
)
where javac >nul 2>nul
if errorlevel 1 (
  echo ERROR: Java JDK is required. javac was not found in PATH.
  pause
  exit /b 1
)

if not exist frontend\node_modules (
  echo Installing React dependencies for the first run...
  pushd frontend
  call npm install
  if errorlevel 1 (popd & echo npm install failed. Check your internet connection. & pause & exit /b 1)
  popd
)

echo.
echo Building the React website...
pushd frontend
call npm run build
if errorlevel 1 (popd & echo React build failed. & pause & exit /b 1)
popd

if exist out rmdir /s /q out
mkdir out
set FILES=
for /r src %%f in (*.java) do call set FILES=%%FILES%% "%%f"
echo.
echo Compiling Java backend...
javac --add-modules jdk.httpserver -d out %FILES%
if errorlevel 1 (echo Java compilation failed. & pause & exit /b 1)
echo.
echo CareerBridge AI is now running as ONE website.
echo Open: http://localhost:8080
echo React interface + Java APIs + PGRKAM navigation
 echo Press Ctrl+C to stop the application.
echo.
java --add-modules jdk.httpserver -cp out com.prj301.pgrkam.Main
pause
