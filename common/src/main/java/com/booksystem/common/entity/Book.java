package com.booksystem.common.entity;

import lombok.Data;
import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class Book implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private Long id;
    private String isbn;
    private String title;
    private String author;
    private String publisher;
    private LocalDateTime publishDate;
    private BigDecimal price;
    private Integer totalCount; // 总数量
    private Integer availableCount; // 可借数量
    private String description;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}

