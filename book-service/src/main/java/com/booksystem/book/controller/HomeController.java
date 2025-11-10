package com.booksystem.book.controller;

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
        result.put("service", "book-service");
        result.put("port", 8003);
        result.put("status", "running");
        result.put("apis", new String[]{
            "GET /api/books - 获取图书列表",
            "GET /api/books/{id} - 获取图书详情",
            "GET /api/books/search?keyword=xxx - 搜索图书",
            "POST /api/books - 创建图书",
            "PUT /api/books - 更新图书",
            "DELETE /api/books/{id} - 删除图书"
        });
        return result;
    }
}

