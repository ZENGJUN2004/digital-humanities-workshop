@echo off

rem 检查Python是否安装
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Python未安装，请先安装Python
    pause
    exit /b 1
)

rem 启动本地服务器
echo 启动本地服务器，访问地址: http://localhost:8000
echo 按Ctrl+C停止服务器
python -m http.server 8000
