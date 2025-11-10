package com.booksystem.webui;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.EnableEurekaClient;

@SpringBootApplication
@EnableEurekaClient
public class WebUiServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(WebUiServiceApplication.class, args);
    }
}

