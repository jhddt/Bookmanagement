# 手动复制前端文件指南

## 问题

Maven构建后，前端文件可能没有正确复制到服务的static目录。

## 手动复制步骤

### 方法一：使用文件管理器（最简单）

1. **打开文件管理器**
2. **复制源文件**：
   - 源目录：`E:\file\idea\booksystem\frontend\dist`
   - 选择所有文件和文件夹（`index.html` 和 `assets` 文件夹）
3. **粘贴到目标目录**：
   - 目标目录：`E:\file\idea\booksystem\user-service\src\main\resources\static`
   - 如果提示覆盖，选择"是"

### 方法二：使用PowerShell命令

在PowerShell中执行（在项目根目录）：

```powershell
# 复制到user-service
Copy-Item -Path "frontend\dist\*" -Destination "user-service\src\main\resources\static\" -Recurse -Force

# 复制到admin-service
Copy-Item -Path "frontend\dist\*" -Destination "admin-service\src\main\resources\static\" -Recurse -Force

# 复制到book-service
Copy-Item -Path "frontend\dist\*" -Destination "book-service\src\main\resources\static\" -Recurse -Force

# 复制到borrow-service
Copy-Item -Path "frontend\dist\*" -Destination "borrow-service\src\main\resources\static\" -Recurse -Force

# 复制到gateway-service
Copy-Item -Path "frontend\dist\*" -Destination "gateway-service\src\main\resources\static\" -Recurse -Force
```

### 方法三：使用xcopy命令

在CMD中执行（在项目根目录）：

```cmd
xcopy /E /I /Y frontend\dist\* user-service\src\main\resources\static\
xcopy /E /I /Y frontend\dist\* admin-service\src\main\resources\static\
xcopy /E /I /Y frontend\dist\* book-service\src\main\resources\static\
xcopy /E /I /Y frontend\dist\* borrow-service\src\main\resources\static\
xcopy /E /I /Y frontend\dist\* gateway-service\src\main\resources\static\
```

## 验证复制是否成功

复制完成后，检查：

```powershell
# 检查文件是否存在
Test-Path "user-service\src\main\resources\static\index.html"
Test-Path "user-service\src\main\resources\static\assets\index-DPLaiMz6.js"

# 列出文件
Get-ChildItem "user-service\src\main\resources\static\assets" | Select-Object Name
```

**应该看到**：
- `index.html`
- `assets/index-DPLaiMz6.js`（或最新的JS文件名）
- `assets/index-BOrl-zwt.css`

## 复制完成后

1. **重启服务**：
   - 停止 `UserServiceApplication`
   - 重新启动 `UserServiceApplication`

2. **清除浏览器缓存**：
   - 按 `Ctrl + Shift + R` 强制刷新
   - 或使用无痕模式访问

3. **访问测试**：
   - 打开：`http://localhost:8001/`
   - 应该自动跳转到：`http://localhost:8001/login`
   - 应该显示登录表单

## 如果仍然没有登录界面

### 检查1：确认文件已更新

查看 `user-service/src/main/resources/static/index.html`，确认引用的JS文件名是最新的（`index-DPLaiMz6.js`）。

### 检查2：检查浏览器控制台

按 `F12` → Console标签，查看是否有404错误：
- 如果 `index-DPLaiMz6.js` 404，说明文件没有复制
- 如果其他错误，查看具体错误信息

### 检查3：检查Network标签

切换到Network标签，刷新页面，查看：
- `index.html` - 应该200
- `assets/index-DPLaiMz6.js` - 应该200
- `assets/index-BOrl-zwt.css` - 应该200

如果JS文件404，需要重新复制。

