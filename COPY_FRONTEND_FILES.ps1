# 复制前端文件到所有服务的PowerShell脚本

$source = "E:\file\idea\booksystem\frontend\dist"
$services = @(
    "user-service",
    "admin-service",
    "book-service",
    "borrow-service",
    "gateway-service"
)

if (-not (Test-Path $source)) {
    Write-Host "错误: 源目录不存在: $source"
    Write-Host "请先构建前端: cd frontend && npm run build"
    exit 1
}

foreach ($service in $services) {
    $dest = "E:\file\idea\booksystem\$service\src\main\resources\static"
    
    if (Test-Path $dest) {
        # 清空目标目录
        Remove-Item "$dest\*" -Recurse -Force -ErrorAction SilentlyContinue
        
        # 复制文件
        Copy-Item "$source\*" -Destination $dest -Recurse -Force
        
        Write-Host "✅ 已复制到 $service"
    } else {
        Write-Host "⚠️  目标目录不存在: $dest"
    }
}

Write-Host "`n完成！所有文件已复制。"
Write-Host "请重启服务并清除浏览器缓存。"

