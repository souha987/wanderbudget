@echo off
echo ========================================================
echo   Lancement complet de WanderBudget (Backend + Frontend)
echo ========================================================
start "WanderBudget Backend (Port 8082)" cmd /k "%~dp0backend\run-backend.bat"
start "WanderBudget Frontend (Port 4200)" cmd /k "%~dp0frontend\run-frontend.bat"
echo.
echo Les deux serveurs sont en cours de lancement :
echo  - Backend  : http://localhost:8082/api/voyages
echo  - Frontend : http://localhost:4200
echo.
