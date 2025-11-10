-- 如果之前添加了role字段，可以执行此脚本移除
USE booksystem_user;

-- 移除role字段（如果存在）
ALTER TABLE t_user DROP COLUMN IF EXISTS role;

