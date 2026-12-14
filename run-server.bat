@echo off
title AI Fashion Designer - Backend Server
echo Starting Backend Server on http://localhost:5000...
set "PATH=C:\Program Files\nodejs;C:\Windows\System32;%PATH%"
cd /d "%~dp0server"
npm run dev
pause
