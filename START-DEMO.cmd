@echo off
cd /d "%~dp0"
call npm.cmd run dev -- --port 3005
pause
