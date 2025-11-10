package com.booksystem.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.web.reactive.function.server.RouterFunction;
import org.springframework.web.reactive.function.server.RouterFunctions;
import org.springframework.web.reactive.function.server.ServerResponse;

import static org.springframework.web.reactive.function.server.RequestPredicates.GET;
import static org.springframework.web.reactive.function.server.ServerResponse.ok;

@Configuration
public class StaticResourceConfig {
    
    @Bean
    public RouterFunction<ServerResponse> staticResourceRouter() {
        RouterFunction<ServerResponse> staticResources = RouterFunctions
                .resources("/assets/**", new ClassPathResource("static/assets/"));
        
        RouterFunction<ServerResponse> indexRoutes = RouterFunctions
                .route(GET("/"), request -> {
                    Resource indexHtml = new ClassPathResource("static/index.html");
                    return ok().contentType(MediaType.TEXT_HTML).bodyValue(indexHtml);
                })
                .andRoute(GET("/dashboard"), request -> {
                    Resource indexHtml = new ClassPathResource("static/index.html");
                    return ok().contentType(MediaType.TEXT_HTML).bodyValue(indexHtml);
                })
                .andRoute(GET("/users"), request -> {
                    Resource indexHtml = new ClassPathResource("static/index.html");
                    return ok().contentType(MediaType.TEXT_HTML).bodyValue(indexHtml);
                })
                .andRoute(GET("/admins"), request -> {
                    Resource indexHtml = new ClassPathResource("static/index.html");
                    return ok().contentType(MediaType.TEXT_HTML).bodyValue(indexHtml);
                })
                .andRoute(GET("/books"), request -> {
                    Resource indexHtml = new ClassPathResource("static/index.html");
                    return ok().contentType(MediaType.TEXT_HTML).bodyValue(indexHtml);
                })
                .andRoute(GET("/borrows"), request -> {
                    Resource indexHtml = new ClassPathResource("static/index.html");
                    return ok().contentType(MediaType.TEXT_HTML).bodyValue(indexHtml);
                });
        
        return staticResources.and(indexRoutes);
    }
}

