package com.booksystem.admin.controller;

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
        result.put("service", "admin-service");
        result.put("port", 8002);
        result.put("status", "running");
        result.put("apis", new String[]{
            "GET /api/admins - 获取管理员列表",
            "GET /api/admins/{id} - 获取管理员详情",
            "POST /api/admins - 创建管理员",
            "PUT /api/admins - 更新管理员",
            "DELETE /api/admins/{id} - 删除管理员"
        });
        return result;
    }
}

