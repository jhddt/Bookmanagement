package com.booksystem.user.controller;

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
        result.put("service", "user-service");
        result.put("port", 8001);
        result.put("status", "running");
        result.put("apis", new String[]{
            "GET /api/users - 获取用户列表",
            "GET /api/users/{id} - 获取用户详情",
            "POST /api/users - 创建用户",
            "PUT /api/users - 更新用户",
            "DELETE /api/users/{id} - 删除用户"
        });
        return result;
    }
}

