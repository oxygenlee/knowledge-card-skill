@echo off
setlocal
if "%~1"=="" goto usage
set "HERE=%~dp0"
for %%F in ("%~1") do set "NAME=%%~nF"
echo Rendering %NAME% ...
node "%HERE%render.mjs" "%~1" "%HERE%out\%NAME%.png"
if errorlevel 1 pause
exit /b

:usage
echo.
echo   Usage: drag a card .html file onto this .cmd to render it to PNG.
echo   Output goes to the out\ folder next to this file.
echo.
pause
exit /b
