@echo off
chcp 65001 >nul
echo ========================================
echo 构建前端并复制到web-ui-service
echo ========================================
echo.

echo 检查Node.js是否已安装...
where npm >nul 2>&1
if errorlevel 1 (
    echo.
    echo [错误] 未检测到Node.js！
    echo.
    echo 请先安装Node.js：
    echo 1. 访问 https://nodejs.org/
    echo 2. 下载并安装LTS版本
    echo 3. 安装完成后重新运行此脚本
    echo.
    pause
    exit /b 1
)

echo [成功] Node.js已安装
echo.

cd frontend

if not exist "frontend" (
    echo [错误] 找不到frontend目录！
    pause
    exit /b 1
)

echo 检查node_modules是否存在...
if not exist "node_modules" (
    echo 正在安装依赖...
    call npm install
    if errorlevel 1 (
        echo [错误] 依赖安装失败！
        pause
        exit /b 1
    )
)

echo.
echo 正在构建前端...
call npm run build
if errorlevel 1 (
    echo [错误] 前端构建失败！
    pause
    exit /b 1
)

echo.
echo 正在复制构建文件到web-ui-service...
if not exist "..\web-ui-service\src\main\resources\static" (
    mkdir "..\web-ui-service\src\main\resources\static"
)

xcopy /E /I /Y "dist\*" "..\web-ui-service\src\main\resources\static\"

echo.
echo ========================================
echo 前端构建完成！
echo ========================================
echo.
echo 构建文件已复制到: web-ui-service\src\main\resources\static\
echo.
echo 现在可以启动web-ui-service服务：
echo   cd web-ui-service
echo   mvn spring-boot:run
echo.
echo 或者重新编译web-ui-service：
echo   cd web-ui-service
echo   mvn clean package
echo.
pause

