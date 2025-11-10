package com.booksystem.common.entity;

import lombok.Data;
import java.io.Serializable;
import java.time.LocalDateTime;

@Data
public class BorrowRecord implements Serializable {
    private static final long serialVersionUID = 1L;
    
    private Long id;
    private Long userId;
    private Long bookId;
    private LocalDateTime borrowTime;
    private LocalDateTime returnTime;
    private LocalDateTime expectedReturnTime; // 预计归还时间
    private Integer status; // 0-已归还 1-借阅中 2-逾期
    private String remark;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
    
    // 关联信息（不存储，用于展示）
    private String userName;
    private String bookTitle;
    private String bookIsbn;
}

