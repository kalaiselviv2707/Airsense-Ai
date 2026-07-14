@echo off
echo Starting AirSense AI Backend...
cd /d "%~dp0backend"
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
