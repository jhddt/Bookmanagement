package com.booksystem.book.entity;

import lombok.Data;
import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "t_book")
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String isbn;
    
    @Column(nullable = false)
    private String title;
    
    private String author;
    private String publisher;
    private LocalDateTime publishDate;
    private BigDecimal price;
    
    @Column(columnDefinition = "int default 0")
    private Integer totalCount; // 总数量
    
    @Column(columnDefinition = "int default 0")
    private Integer availableCount; // 可借数量
    
    @Column(columnDefinition = "text")
    private String description;
    
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
    
    @PrePersist
    public void prePersist() {
        createTime = LocalDateTime.now();
        updateTime = LocalDateTime.now();
        if (totalCount == null) {
            totalCount = 0;
        }
        if (availableCount == null) {
            availableCount = 0;
        }
    }
    
    @PreUpdate
    public void preUpdate() {
        updateTime = LocalDateTime.now();
    }
}

