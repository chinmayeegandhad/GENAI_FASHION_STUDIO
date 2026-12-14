@echo off
echo Starting AI Fashion Designer (Backend + Frontend)...
start "Backend Server" "%~dp0run-server.bat"
start "Frontend Client" "%~dp0run-client.bat"
