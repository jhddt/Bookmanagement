package com.booksystem.borrow.entity;

import lombok.Data;
import javax.persistence.*;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "t_borrow_record")
public class BorrowRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long userId;
    
    @Column(nullable = false)
    private Long bookId;
    
    private LocalDateTime borrowTime;
    private LocalDateTime returnTime;
    private LocalDateTime expectedReturnTime; // 预计归还时间
    
    @Column(columnDefinition = "int default 1")
    private Integer status; // 0-已归还 1-借阅中 2-逾期
    
    @Column(columnDefinition = "text")
    private String remark;
    
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
    
    // 关联信息（不存储，用于展示）
    @Transient
    private String userName;
    @Transient
    private String bookTitle;
    @Transient
    private String bookIsbn;
    
    @PrePersist
    public void prePersist() {
        createTime = LocalDateTime.now();
        updateTime = LocalDateTime.now();
        if (borrowTime == null) {
            borrowTime = LocalDateTime.now();
        }
        if (expectedReturnTime == null) {
            expectedReturnTime = LocalDateTime.now().plusDays(30); // 默认30天
        }
        if (status == null) {
            status = 1; // 借阅中
        }
    }
    
    @PreUpdate
    public void preUpdate() {
        updateTime = LocalDateTime.now();
    }
}

