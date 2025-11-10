package com.booksystem.admin.entity;

import lombok.Data;
import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "t_admin")
public class Admin {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String username;
    
    @Column(nullable = false)
    private String password;
    
    private String name;
    private String email;
    private String phone;
    
    @Column(columnDefinition = "int default 1")
    private Integer role; // 1-普通管理员 2-超级管理员
    
    @Column(columnDefinition = "int default 1")
    private Integer status; // 0-禁用 1-启用
    
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
    
    @PrePersist
    public void prePersist() {
        createTime = LocalDateTime.now();
        updateTime = LocalDateTime.now();
        if (status == null) {
            status = 1;
        }
        if (role == null) {
            role = 1;
        }
    }
    
    @PreUpdate
    public void preUpdate() {
        updateTime = LocalDateTime.now();
    }
}

