package com.booksystem.gateway.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

@RestController
public class HomeController {
    
    @GetMapping("/")
    public Map<String, Object> home() {
        Map<String, Object> result = new HashMap<>();
        result.put("service", "gateway-service");
        result.put("port", 8080);
        result.put("status", "running");
        result.put("message", "API Gateway - 所有API通过此网关访问");
        result.put("apis", new String[]{
            "GET /api/users - 用户管理",
            "GET /api/admins - 管理员管理",
            "GET /api/books - 图书管理",
            "GET /api/borrows - 借阅管理"
        });
        result.put("frontend", "http://localhost:3000 - 前端页面");
        return result;
    }
}

