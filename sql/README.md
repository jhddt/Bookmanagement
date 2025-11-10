# 数据库初始化脚本说明

## 数据库信息
- 主机：localhost:3306
- 用户名：root
- 密码：123456

## 执行方式

### 方式一：使用MySQL命令行（推荐）

1. 打开MySQL命令行客户端：
```bash
mysql -uroot -p123456
```

2. 依次执行以下SQL脚本：
```sql
-- 执行用户数据库脚本
source sql/01_booksystem_user.sql;

-- 执行管理员数据库脚本
source sql/02_booksystem_admin.sql;

-- 执行图书数据库脚本
source sql/03_booksystem_book.sql;

-- 执行借阅数据库脚本
source sql/04_booksystem_borrow.sql;
```

### 方式二：使用MySQL Workbench或其他图形化工具

1. 打开MySQL Workbench
2. 连接到数据库（localhost:3306, root, 123456）
3. 依次打开并执行以下文件：
   - `sql/01_booksystem_user.sql`
   - `sql/02_booksystem_admin.sql`
   - `sql/03_booksystem_book.sql`
   - `sql/04_booksystem_borrow.sql`

### 方式三：使用命令行直接执行

在项目根目录下执行：

```bash
# Windows PowerShell
mysql -uroot -p123456 < sql/01_booksystem_user.sql
mysql -uroot -p123456 < sql/02_booksystem_admin.sql
mysql -uroot -p123456 < sql/03_booksystem_book.sql
mysql -uroot -p123456 < sql/04_booksystem_borrow.sql

# Linux/Mac
mysql -uroot -p123456 < sql/01_booksystem_user.sql
mysql -uroot -p123456 < sql/02_booksystem_admin.sql
mysql -uroot -p123456 < sql/03_booksystem_book.sql
mysql -uroot -p123456 < sql/04_booksystem_borrow.sql
```

## 初始数据说明

### 用户数据（5条）
- 用户名：zhangsan, lisi, wangwu, zhaoliu, sunqi
- 密码：123456（所有用户）
- 状态：全部启用

### 管理员数据（3条）
- 超级管理员：admin（密码：123456）
- 普通管理员：manager1, manager2（密码：123456）
- 状态：全部启用

### 图书数据（10条）
包含各类技术书籍，如：
- Java编程思想
- Spring Boot实战
- 深入理解计算机系统
- 设计模式
- 算法导论
- MySQL必知必会
- Python编程：从入门到实践
- 微服务架构设计模式
- Redis设计与实现
- 分布式系统概念与设计

### 借阅记录数据（8条）
包含不同状态的借阅记录：
- 借阅中：5条
- 已归还：2条
- 逾期：1条

## 注意事项

1. 执行脚本前请确保MySQL服务已启动
2. 如果数据库已存在，脚本会先删除旧表再创建新表（DROP TABLE IF EXISTS）
3. 所有密码均为：123456（生产环境请修改）
4. 执行脚本后，各服务的JPA配置（ddl-auto: update）会自动同步表结构

