package com.booksystem.webui.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/**")
                .addResourceLocations("classpath:/static/")
                .resourceChain(false);
    }
    
    @Override
    public void addViewControllers(ViewControllerRegistry registry) {
        // 所有非API路径都返回index.html，由前端路由处理
        registry.addViewController("/")
                .setViewName("forward:/index.html");
        registry.addViewController("/dashboard")
                .setViewName("forward:/index.html");
        registry.addViewController("/users")
                .setViewName("forward:/index.html");
        registry.addViewController("/admins")
                .setViewName("forward:/index.html");
        registry.addViewController("/books")
                .setViewName("forward:/index.html");
        registry.addViewController("/borrows")
                .setViewName("forward:/index.html");
    }
}

