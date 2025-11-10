package com.booksystem.borrow.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

@RestController
public class HomeController {
    
    // 移除根路径映射，让WebConfig处理前端路由
    // 如果需要查看服务信息，可以访问 /api/info
    @GetMapping("/api/info")
    public Map<String, Object> info() {
        Map<String, Object> result = new HashMap<>();
        result.put("service", "borrow-service");
        result.put("port", 8004);
        result.put("status", "running");
        result.put("apis", new String[]{
            "GET /api/borrows - 获取借阅记录列表",
            "GET /api/borrows/{id} - 获取借阅记录详情",
            "GET /api/borrows/user/{userId} - 获取用户借阅记录",
            "GET /api/borrows/overdue - 获取逾期记录",
            "POST /api/borrows/borrow?userId=xxx&bookId=xxx&days=30 - 借阅图书",
            "POST /api/borrows/return/{id} - 归还图书"
        });
        return result;
    }
}

