package com.booksystem.user.controller;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ApiProxyController {
    
    private final RestTemplate restTemplate = new RestTemplate();
    private static final String GATEWAY_URL = "http://localhost:8080";
    
    // 直接服务URL映射（当Gateway不可用时使用）
    private static final Map<String, String> SERVICE_URLS = new HashMap<String, String>() {{
        put("/api/admins", "http://localhost:8002/api/admins");
        put("/api/books", "http://localhost:8003/api/books");
        put("/api/borrows", "http://localhost:8004/api/borrows");
    }};
    
    @RequestMapping(value = {"/admins/**", "/books/**", "/borrows/**"}, method = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
    public ResponseEntity<?> proxy(@RequestBody(required = false) Object body,
                                   @RequestHeader(required = false) HttpHeaders headers,
                                   HttpMethod method,
                                   HttpServletRequest request) {
        String requestPath = request.getRequestURI();
        String queryString = request.getQueryString();
        
        // 首先尝试通过Gateway
        try {
            String url = GATEWAY_URL + requestPath;
            if (queryString != null && !queryString.isEmpty()) {
                url += "?" + queryString;
            }
            
            HttpHeaders proxyHeaders = new HttpHeaders();
            if (headers != null) {
                headers.forEach((key, values) -> {
                    if (!key.equalsIgnoreCase("host") && !key.equalsIgnoreCase("content-length")) {
                        proxyHeaders.put(key, values);
                    }
                });
            }
            
            HttpEntity<Object> entity = new HttpEntity<>(body, proxyHeaders);
            ResponseEntity<Object> response = restTemplate.exchange(url, method, entity, Object.class);
            return response;
        } catch (RestClientException e) {
            // Gateway不可用，尝试直接调用服务
            String directUrl = getDirectServiceUrl(requestPath);
            if (directUrl != null) {
                try {
                    String url = directUrl;
                    if (queryString != null && !queryString.isEmpty()) {
                        url += "?" + queryString;
                    }
                    
                    HttpHeaders proxyHeaders = new HttpHeaders();
                    if (headers != null) {
                        headers.forEach((key, values) -> {
                            if (!key.equalsIgnoreCase("host") && !key.equalsIgnoreCase("content-length")) {
                                proxyHeaders.put(key, values);
                            }
                        });
                    }
                    
                    HttpEntity<Object> entity = new HttpEntity<>(body, proxyHeaders);
                    ResponseEntity<Object> response = restTemplate.exchange(url, method, entity, Object.class);
                    return response;
                } catch (Exception ex) {
                    e.printStackTrace();
                    return ResponseEntity.status(500).body(createErrorResponse(
                        "服务不可用", 
                        "Gateway和直接服务调用都失败: " + ex.getMessage(),
                        requestPath
                    ));
                }
            }
            
            e.printStackTrace();
            return ResponseEntity.status(500).body(createErrorResponse(
                "Gateway不可用", 
                "无法连接到Gateway服务 (http://localhost:8080)，请确保Gateway服务已启动",
                requestPath
            ));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body(createErrorResponse(
                "代理错误", 
                e.getMessage(),
                requestPath
            ));
        }
    }
    
    private String getDirectServiceUrl(String requestPath) {
        // 匹配路径前缀
        for (Map.Entry<String, String> entry : SERVICE_URLS.entrySet()) {
            if (requestPath.startsWith(entry.getKey())) {
                // 替换路径前缀
                String suffix = requestPath.substring(entry.getKey().length());
                return entry.getValue() + suffix;
            }
        }
        return null;
    }
    
    private Map<String, Object> createErrorResponse(String error, String message, String path) {
        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("code", 500);
        response.put("message", error + ": " + message);
        response.put("path", path);
        response.put("hint", "请确保以下服务已启动: Gateway(8080), Admin-Service(8002), Book-Service(8003), Borrow-Service(8004)");
        return response;
    }
}

