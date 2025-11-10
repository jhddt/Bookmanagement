@echo off
chcp 65001 >nul
echo ========================================
echo 图书借阅系统 - 数据库初始化脚本
echo ========================================
echo.

echo 正在初始化用户数据库...
mysql -uroot -p123456 < sql\01_booksystem_user.sql
if %errorlevel% neq 0 (
    echo [错误] 用户数据库初始化失败！
    pause
    exit /b 1
)
echo [成功] 用户数据库初始化完成
echo.

echo 正在初始化管理员数据库...
mysql -uroot -p123456 < sql\02_booksystem_admin.sql
if %errorlevel% neq 0 (
    echo [错误] 管理员数据库初始化失败！
    pause
    exit /b 1
)
echo [成功] 管理员数据库初始化完成
echo.

echo 正在初始化图书数据库...
mysql -uroot -p123456 < sql\03_booksystem_book.sql
if %errorlevel% neq 0 (
    echo [错误] 图书数据库初始化失败！
    pause
    exit /b 1
)
echo [成功] 图书数据库初始化完成
echo.

echo 正在初始化借阅数据库...
mysql -uroot -p123456 < sql\04_booksystem_borrow.sql
if %errorlevel% neq 0 (
    echo [错误] 借阅数据库初始化失败！
    pause
    exit /b 1
)
echo [成功] 借阅数据库初始化完成
echo.

echo ========================================
echo 所有数据库初始化完成！
echo ========================================
pause

