@echo off
title AI Fashion Designer - Frontend Client
echo Starting Frontend Client on http://localhost:5173...
set "PATH=C:\Program Files\nodejs;C:\Windows\System32;%PATH%"
cd /d "%~dp0client"
npm run dev
pause
