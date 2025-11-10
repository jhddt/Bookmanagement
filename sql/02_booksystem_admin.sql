-- 创建管理员数据库
CREATE DATABASE IF NOT EXISTS booksystem_admin CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE booksystem_admin;

-- 创建管理员表
DROP TABLE IF EXISTS t_admin;
CREATE TABLE t_admin (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码',
    name VARCHAR(100) COMMENT '姓名',
    email VARCHAR(100) COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '电话',
    role INT DEFAULT 1 COMMENT '角色：1-普通管理员 2-超级管理员',
    status INT DEFAULT 1 COMMENT '状态：0-禁用 1-启用',
    create_time DATETIME COMMENT '创建时间',
    update_time DATETIME COMMENT '更新时间',
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='管理员表';

-- 插入初始管理员数据
INSERT INTO t_admin (username, password, name, email, phone, role, status, create_time, update_time) VALUES
('admin', '123456', '系统管理员', 'admin@booksystem.com', '13900139001', 2, 1, NOW(), NOW()),
('manager1', '123456', '图书管理员1', 'manager1@booksystem.com', '13900139002', 1, 1, NOW(), NOW()),
('manager2', '123456', '图书管理员2', 'manager2@booksystem.com', '13900139003', 1, 1, NOW(), NOW());

