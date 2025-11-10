# 重新构建和测试指南

## 已完成的修改

1. ✅ 修复了 `App.jsx` 的路由配置
2. ✅ 添加了登录页面的重定向检查
3. ✅ 更新了 `index.html` 引用最新的JS文件

## 现在需要执行

### 步骤1：重新构建前端（必须）

由于修改了前端代码，需要重新构建：

**在IDE中**：
1. Maven工具窗口 → Lifecycle → `clean`
2. Maven工具窗口 → Lifecycle → `install`

**或者如果您可以使用npm**：
```bash
cd E:\file\idea\booksystem\frontend
npm run build
```

### 步骤2：验证文件已更新

构建完成后，检查：

```powershell
# 检查构建文件
Get-ChildItem "frontend\dist\assets" | Select-Object Name, LastWriteTime

# 检查服务文件
Get-ChildItem "user-service\src\main\resources\static\assets" | Select-Object Name, LastWriteTime
```

**应该看到**：
- `index-DPLaiMz6.js`（或更新的文件名）
- 文件时间应该是最新的

### 步骤3：如果文件未自动复制

如果Maven构建后文件没有自动复制到服务目录，手动复制：

**使用文件管理器**：
1. 打开 `E:\file\idea\booksystem\frontend\dist`
2. 选择所有文件（`index.html` 和 `assets` 文件夹）
3. 复制
4. 粘贴到 `E:\file\idea\booksystem\user-service\src\main\resources\static\`
5. 选择"替换所有文件"

### 步骤4：重启服务

- 停止 `UserServiceApplication`
- 重新启动 `UserServiceApplication`

### 步骤5：清除浏览器缓存

**重要**：必须清除缓存！

1. **清除localStorage**（在浏览器控制台）：
   ```javascript
   localStorage.clear()
   ```

2. **强制刷新**：
   - 按 `Ctrl + Shift + R`
   - 或使用无痕模式访问

### 步骤6：访问测试

访问：`http://localhost:8001/`

**应该看到**：
- 自动跳转到 `/login`
- 显示登录表单（不是MainLayout）
- 有用户名和密码输入框

## 如果仍然没有登录界面

### 检查1：浏览器控制台

按 `F12` → Console标签，查看：
- 是否有JavaScript错误？
- 是否有404错误（特别是JS文件）？

### 检查2：Network标签

切换到Network标签，刷新页面，查看：
- `index.html` - 应该200
- `assets/index-*.js` - 应该200
- 如果JS文件404，说明文件没有正确复制

### 检查3：检查文件内容

确认 `user-service/src/main/resources/static/index.html` 引用的JS文件名与 `frontend/dist/index.html` 一致。

## 快速操作

**在浏览器控制台执行**（F12 → Console）：
```javascript
// 清除所有存储
localStorage.clear()
sessionStorage.clear()
// 强制刷新
location.reload(true)
```

然后应该能看到登录界面了。

