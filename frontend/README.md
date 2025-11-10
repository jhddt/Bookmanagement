# 前端项目说明

## 启动前端服务

### 1. 安装依赖
```bash
cd frontend
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 访问前端页面
启动成功后，访问：**http://localhost:3000**

## 注意事项

1. **必须先启动后端服务**，前端才能正常工作
2. 前端通过代理访问后端API（配置在 `vite.config.js` 中）
3. 确保网关服务（8080端口）已启动

## 前端功能

- 用户管理：增删改查用户信息
- 管理员管理：增删改查管理员信息
- 图书管理：增删改查图书信息，支持搜索
- 借阅管理：借阅、归还图书，查看借阅记录

## 技术栈

- React 18
- Vite
- Ant Design 5
- Axios
- React Router

## 构建生产版本

```bash
npm run build
```

构建后的文件在 `dist/` 目录中。

