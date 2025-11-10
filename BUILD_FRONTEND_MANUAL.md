# 手动构建前端指南

## 前提条件

您说可以使用 `node` 指令了，这很好！现在需要确保 `npm` 也可用。

## 检查环境

### 1. 检查Node.js和npm

在新的命令行窗口中执行：

```bash
node --version
npm --version
```

**如果npm不可用**：
- 需要重启命令行窗口（环境变量更改后需要重启）
- 或者检查npm是否已添加到PATH

### 2. 如果npm仍然不可用

可以尝试使用完整路径，或者使用Maven自动构建（推荐）。

## 构建前端

### 方法一：使用npm（如果可用）

1. **打开新的命令行窗口**（重要！环境变量更改后需要重启）

2. **进入frontend目录**：
   ```bash
   cd E:\file\idea\booksystem\frontend
   ```

3. **安装依赖**（如果需要）：
   ```bash
   npm install
   ```

4. **构建前端**：
   ```bash
   npm run build
   ```

5. **复制文件到服务**：
   
   在PowerShell中执行（在项目根目录）：
   ```powershell
   # 复制到user-service
   Copy-Item -Path "frontend\dist\*" -Destination "user-service\src\main\resources\static\" -Recurse -Force
   
   # 复制到其他服务
   Copy-Item -Path "frontend\dist\*" -Destination "admin-service\src\main\resources\static\" -Recurse -Force
   Copy-Item -Path "frontend\dist\*" -Destination "book-service\src\main\resources\static\" -Recurse -Force
   Copy-Item -Path "frontend\dist\*" -Destination "borrow-service\src\main\resources\static\" -Recurse -Force
   Copy-Item -Path "frontend\dist\*" -Destination "gateway-service\src\main\resources\static\" -Recurse -Force
   ```

### 方法二：使用Maven自动构建（推荐）

如果npm不可用，可以使用Maven自动构建：

1. **在IDE中**：
   - Maven工具窗口 → Lifecycle → `clean`
   - Maven工具窗口 → Lifecycle → `install`

2. **Maven会自动**：
   - 安装Node.js和npm（如果需要）
   - 安装前端依赖
   - 构建前端
   - 复制文件到各服务

### 方法三：使用文件管理器手动复制

如果前端已经构建（`frontend/dist` 目录存在）：

1. **打开文件管理器**
2. **复制**：`E:\file\idea\booksystem\frontend\dist` 中的所有文件
3. **粘贴到**：`E:\file\idea\booksystem\user-service\src\main\resources\static\`
4. **重复**：复制到其他服务的static目录

## 验证构建

构建完成后，检查：

```powershell
# 检查构建文件
Test-Path "frontend\dist\index.html"
Test-Path "frontend\dist\assets"

# 检查文件是否已复制
Test-Path "user-service\src\main\resources\static\index.html"
Test-Path "user-service\src\main\resources\static\assets\index-*.js"
```

## 构建完成后

1. **重启服务**：
   - 停止 `UserServiceApplication`
   - 重新启动 `UserServiceApplication`

2. **清除浏览器缓存**：
   - 按 `Ctrl + Shift + R` 强制刷新
   - 或使用无痕模式访问

3. **访问测试**：
   - 打开：`http://localhost:8001/`
   - 应该自动跳转到登录页面

## 如果npm仍然不可用

### 检查Node.js安装

1. **查找Node.js安装路径**：
   - 通常在：`C:\Program Files\nodejs\`
   - 或：`C:\Users\您的用户名\AppData\Roaming\npm`

2. **手动添加到PATH**：
   - 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
   - 在Path中添加Node.js的安装路径

3. **重启命令行窗口**

### 使用Maven构建（最简单）

如果npm配置有问题，直接使用Maven构建：
- IDE中：Maven → Lifecycle → `clean` → `install`
- Maven会自动处理Node.js和npm的安装

## 快速操作

**如果您可以使用node，请在新的命令行窗口中执行**：

```bash
# 1. 进入frontend目录
cd E:\file\idea\booksystem\frontend

# 2. 检查npm是否可用
npm --version

# 3. 如果npm可用，构建前端
npm run build

# 4. 然后使用文件管理器复制 dist 目录到各服务的 static 目录
```

