-- 创建图书数据库
CREATE DATABASE IF NOT EXISTS booksystem_book CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE booksystem_book;

-- 创建图书表
DROP TABLE IF EXISTS t_book;
CREATE TABLE t_book (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    isbn VARCHAR(50) NOT NULL UNIQUE COMMENT 'ISBN编号',
    title VARCHAR(200) NOT NULL COMMENT '书名',
    author VARCHAR(100) COMMENT '作者',
    publisher VARCHAR(100) COMMENT '出版社',
    publish_date DATETIME COMMENT '出版日期',
    price DECIMAL(10, 2) COMMENT '价格',
    total_count INT DEFAULT 0 COMMENT '总数量',
    available_count INT DEFAULT 0 COMMENT '可借数量',
    description TEXT COMMENT '描述',
    create_time DATETIME COMMENT '创建时间',
    update_time DATETIME COMMENT '更新时间',
    INDEX idx_isbn (isbn),
    INDEX idx_title (title),
    INDEX idx_author (author)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书表';

-- 插入初始图书数据
INSERT INTO t_book (isbn, title, author, publisher, publish_date, price, total_count, available_count, description, create_time, update_time) VALUES
('9787111213826', 'Java编程思想', 'Bruce Eckel', '机械工业出版社', '2020-01-15 00:00:00', 89.00, 10, 8, 'Java编程经典教材，深入浅出地介绍了Java编程的核心概念和思想。', NOW(), NOW()),
('9787111544937', 'Spring Boot实战', '汪云飞', '人民邮电出版社', '2021-03-20 00:00:00', 79.00, 8, 6, '全面介绍Spring Boot框架的使用，包含大量实战案例。', NOW(), NOW()),
('9787115428028', '深入理解计算机系统', 'Randal E. Bryant', '机械工业出版社', '2019-06-10 00:00:00', 139.00, 5, 3, '计算机系统领域的经典教材，深入讲解计算机系统的工作原理。', NOW(), NOW()),
('9787115352118', '设计模式：可复用面向对象软件的基础', 'Gang of Four', '机械工业出版社', '2020-09-01 00:00:00', 65.00, 12, 10, '设计模式领域的经典著作，介绍了23种常用的设计模式。', NOW(), NOW()),
('9787115123459', '算法导论', 'Thomas H. Cormen', '机械工业出版社', '2021-01-05 00:00:00', 128.00, 6, 4, '算法领域的权威教材，全面系统地介绍了各种算法和数据结构。', NOW(), NOW()),
('9787111407010', 'MySQL必知必会', 'Ben Forta', '人民邮电出版社', '2020-11-15 00:00:00', 49.00, 15, 12, 'MySQL数据库入门教程，适合初学者快速掌握MySQL的使用。', NOW(), NOW()),
('9787111213827', 'Python编程：从入门到实践', 'Eric Matthes', '人民邮电出版社', '2021-02-20 00:00:00', 89.00, 10, 9, 'Python编程入门教材，通过实践项目学习Python编程。', NOW(), NOW()),
('9787111544938', '微服务架构设计模式', 'Chris Richardson', '机械工业出版社', '2020-08-10 00:00:00', 99.00, 7, 5, '详细介绍微服务架构的设计模式和最佳实践。', NOW(), NOW()),
('9787115428029', 'Redis设计与实现', '黄健宏', '机械工业出版社', '2021-04-01 00:00:00', 79.00, 9, 7, '深入讲解Redis的内部实现原理和设计思想。', NOW(), NOW()),
('9787115352119', '分布式系统概念与设计', 'George Coulouris', '机械工业出版社', '2020-12-05 00:00:00', 98.00, 6, 4, '分布式系统领域的经典教材，全面介绍分布式系统的设计原理。', NOW(), NOW());

