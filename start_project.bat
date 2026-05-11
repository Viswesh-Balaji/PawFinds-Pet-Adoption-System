@echo off
echo Starting PawFinds Pet Adoption System...

REM Start the server in the background
start cmd /k "cd Pet Adoption System/server && node server.js"

REM Wait a moment for server to start
timeout /t 5 /nobreak > nul

REM Start the client
cd Pet Adoption System/Client
npm start
