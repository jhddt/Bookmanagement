package com.booksystem.borrow.controller;

import com.booksystem.borrow.entity.BorrowRecord;
import com.booksystem.borrow.service.BorrowService;
import com.booksystem.common.entity.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/borrows")
public class BorrowController {
    
    @Autowired
    private BorrowService borrowService;
    
    @GetMapping
    public Result<List<BorrowRecord>> findAll() {
        return borrowService.findAll();
    }
    
    @GetMapping("/{id}")
    public Result<BorrowRecord> findById(@PathVariable Long id) {
        return borrowService.findById(id);
    }
    
    @GetMapping("/user/{userId}")
    public Result<List<BorrowRecord>> findByUserId(@PathVariable Long userId) {
        return borrowService.findByUserId(userId);
    }
    
    @GetMapping("/book/{bookId}")
    public Result<List<BorrowRecord>> findByBookId(@PathVariable Long bookId) {
        return borrowService.findByBookId(bookId);
    }
    
    @GetMapping("/overdue")
    public Result<List<BorrowRecord>> findOverdueRecords() {
        return borrowService.findOverdueRecords();
    }
    
    @PostMapping("/borrow")
    public Result<BorrowRecord> borrow(@RequestParam Long userId, 
                                      @RequestParam Long bookId,
                                      @RequestParam(required = false) Integer days) {
        return borrowService.borrow(userId, bookId, days);
    }
    
    @PostMapping("/return/{id}")
    public Result<BorrowRecord> returnBook(@PathVariable Long id) {
        return borrowService.returnBook(id);
    }
    
    @DeleteMapping("/{id}")
    public Result<Void> deleteById(@PathVariable Long id) {
        return borrowService.deleteById(id);
    }
}

