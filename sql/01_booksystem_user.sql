-- 创建用户数据库
CREATE DATABASE IF NOT EXISTS booksystem_user CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE booksystem_user;

-- 创建用户表
DROP TABLE IF EXISTS t_user;
CREATE TABLE t_user (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(255) NOT NULL COMMENT '密码',
    name VARCHAR(100) COMMENT '姓名',
    email VARCHAR(100) COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '电话',
    status INT DEFAULT 1 COMMENT '状态：0-禁用 1-启用',
    create_time DATETIME COMMENT '创建时间',
    update_time DATETIME COMMENT '更新时间',
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 插入初始用户数据
INSERT INTO t_user (username, password, name, email, phone, status, create_time, update_time) VALUES
('zhangsan', '123456', '张三', 'zhangsan@example.com', '13800138001', 1, NOW(), NOW()),
('lisi', '123456', '李四', 'lisi@example.com', '13800138002', 1, NOW(), NOW()),
('wangwu', '123456', '王五', 'wangwu@example.com', '13800138003', 1, NOW(), NOW()),
('zhaoliu', '123456', '赵六', 'zhaoliu@example.com', '13800138004', 1, NOW(), NOW()),
('sunqi', '123456', '孙七', 'sunqi@example.com', '13800138005', 1, NOW(), NOW());

