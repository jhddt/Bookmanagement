package com.booksystem.borrow.service;

import com.booksystem.borrow.entity.BorrowRecord;
import com.booksystem.borrow.feign.BookServiceClient;
import com.booksystem.borrow.feign.UserServiceClient;
import com.booksystem.borrow.repository.BorrowRecordRepository;
import com.booksystem.common.entity.Book;
import com.booksystem.common.entity.Result;
import com.booksystem.common.entity.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BorrowService {
    
    @Autowired
    private BorrowRecordRepository borrowRecordRepository;
    
    @Autowired
    private UserServiceClient userServiceClient;
    
    @Autowired
    private BookServiceClient bookServiceClient;
    
    public Result<List<BorrowRecord>> findAll() {
        List<BorrowRecord> records = borrowRecordRepository.findAll();
        enrichRecords(records);
        return Result.success(records);
    }
    
    public Result<BorrowRecord> findById(Long id) {
        return borrowRecordRepository.findById(id)
                .map(record -> {
                    enrichRecord(record);
                    return Result.success(record);
                })
                .orElseGet(() -> Result.error("借阅记录不存在"));
    }
    
    public Result<List<BorrowRecord>> findByUserId(Long userId) {
        List<BorrowRecord> records = borrowRecordRepository.findByUserId(userId);
        enrichRecords(records);
        return Result.success(records);
    }
    
    public Result<List<BorrowRecord>> findByBookId(Long bookId) {
        List<BorrowRecord> records = borrowRecordRepository.findByBookId(bookId);
        enrichRecords(records);
        return Result.success(records);
    }
    
    public Result<List<BorrowRecord>> findOverdueRecords() {
        List<BorrowRecord> records = borrowRecordRepository.findOverdueRecords();
        enrichRecords(records);
        return Result.success(records);
    }
    
    @Transactional
    public Result<BorrowRecord> borrow(Long userId, Long bookId, Integer days) {
        // 验证用户
        Result<User> userResult = userServiceClient.getUserById(userId);
        if (userResult.getCode() != 200 || userResult.getData() == null) {
            return Result.error("用户不存在");
        }
        
        // 验证图书
        Result<Book> bookResult = bookServiceClient.getBookById(bookId);
        if (bookResult.getCode() != 200 || bookResult.getData() == null) {
            return Result.error("图书不存在");
        }
        Book book = bookResult.getData();
        
        // 检查可借数量
        if (book.getAvailableCount() <= 0) {
            return Result.error("图书可借数量不足");
        }
        
        // 减少可借数量
        Result<Book> decreaseResult = bookServiceClient.decreaseAvailableCount(bookId, 1);
        if (decreaseResult.getCode() != 200) {
            return Result.error("借阅失败：" + decreaseResult.getMessage());
        }
        
        // 创建借阅记录
        BorrowRecord record = new BorrowRecord();
        record.setUserId(userId);
        record.setBookId(bookId);
        record.setBorrowTime(LocalDateTime.now());
        record.setExpectedReturnTime(LocalDateTime.now().plusDays(days != null ? days : 30));
        record.setStatus(1); // 借阅中
        
        BorrowRecord saved = borrowRecordRepository.save(record);
        enrichRecord(saved);
        return Result.success("借阅成功", saved);
    }
    
    @Transactional
    public Result<BorrowRecord> returnBook(Long id) {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElse(null);
        if (record == null) {
            return Result.error("借阅记录不存在");
        }
        if (record.getStatus() == 0) {
            return Result.error("该图书已归还");
        }
        
        // 增加可借数量
        Result<Book> increaseResult = bookServiceClient.increaseAvailableCount(record.getBookId(), 1);
        if (increaseResult.getCode() != 200) {
            return Result.error("归还失败：" + increaseResult.getMessage());
        }
        
        // 更新借阅记录
        record.setReturnTime(LocalDateTime.now());
        record.setStatus(0); // 已归还
        
        BorrowRecord saved = borrowRecordRepository.save(record);
        enrichRecord(saved);
        return Result.success("归还成功", saved);
    }
    
    @Transactional
    public Result<Void> deleteById(Long id) {
        if (!borrowRecordRepository.existsById(id)) {
            return Result.error("借阅记录不存在");
        }
        borrowRecordRepository.deleteById(id);
        return Result.success();
    }
    
    private void enrichRecords(List<BorrowRecord> records) {
        records.forEach(this::enrichRecord);
    }
    
    private void enrichRecord(BorrowRecord record) {
        try {
            Result<User> userResult = userServiceClient.getUserById(record.getUserId());
            if (userResult.getCode() == 200 && userResult.getData() != null) {
                User user = userResult.getData();
                record.setUserName(user.getName() != null ? user.getName() : user.getUsername());
            }
            
            Result<Book> bookResult = bookServiceClient.getBookById(record.getBookId());
            if (bookResult.getCode() == 200 && bookResult.getData() != null) {
                Book book = bookResult.getData();
                record.setBookTitle(book.getTitle());
                record.setBookIsbn(book.getIsbn());
            }
        } catch (Exception e) {
            // 忽略异常，不影响主流程
        }
    }
}

