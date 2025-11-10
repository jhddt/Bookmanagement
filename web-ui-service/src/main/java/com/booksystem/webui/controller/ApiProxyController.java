package com.booksystem.webui.controller;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api")
public class ApiProxyController {
    
    private final RestTemplate restTemplate = new RestTemplate();
    private static final String GATEWAY_URL = "http://localhost:8080";
    
    @RequestMapping(value = "/**", method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxy(@RequestBody(required = false) Object body,
                                   @RequestHeader(required = false) HttpHeaders headers,
                                   HttpMethod method,
                                   HttpServletRequest request) {
        try {
            // 获取请求路径和查询参数
            String requestPath = request.getRequestURI();
            String queryString = request.getQueryString();
            
            // 构建完整URL
            String url = GATEWAY_URL + requestPath;
            if (queryString != null && !queryString.isEmpty()) {
                url += "?" + queryString;
            }
            
            // 创建请求头（排除Host等）
            HttpHeaders proxyHeaders = new HttpHeaders();
            if (headers != null) {
                headers.forEach((key, values) -> {
                    if (!key.equalsIgnoreCase("host") && !key.equalsIgnoreCase("content-length")) {
                        proxyHeaders.put(key, values);
                    }
                });
            }
            
            // 创建请求实体
            HttpEntity<Object> entity = new HttpEntity<>(body, proxyHeaders);
            
            // 转发请求
            ResponseEntity<Object> response = restTemplate.exchange(url, method, entity, Object.class);
            
            return response;
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Proxy error: " + e.getMessage());
        }
    }
}
