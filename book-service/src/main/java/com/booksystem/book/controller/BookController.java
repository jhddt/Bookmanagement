package com.booksystem.book.controller;

import com.booksystem.common.entity.Result;
import com.booksystem.book.entity.Book;
import com.booksystem.book.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {
    
    @Autowired
    private BookService bookService;
    
    @GetMapping
    public Result<List<Book>> findAll() {
        return bookService.findAll();
    }
    
    @GetMapping("/{id}")
    public Result<Book> findById(@PathVariable Long id) {
        return bookService.findById(id);
    }
    
    @GetMapping("/isbn/{isbn}")
    public Result<Book> findByIsbn(@PathVariable String isbn) {
        return bookService.findByIsbn(isbn);
    }
    
    @GetMapping("/search")
    public Result<List<Book>> search(@RequestParam String keyword) {
        return bookService.search(keyword);
    }
    
    @PostMapping
    public Result<Book> save(@RequestBody Book book) {
        return bookService.save(book);
    }
    
    @PutMapping
    public Result<Book> update(@RequestBody Book book) {
        return bookService.update(book);
    }
    
    @DeleteMapping("/{id}")
    public Result<Void> deleteById(@PathVariable Long id) {
        return bookService.deleteById(id);
    }
    
    @PutMapping("/{id}/decrease")
    public Result<Book> decreaseAvailableCount(@PathVariable Long id, @RequestParam Integer count) {
        return bookService.decreaseAvailableCount(id, count);
    }
    
    @PutMapping("/{id}/increase")
    public Result<Book> increaseAvailableCount(@PathVariable Long id, @RequestParam Integer count) {
        return bookService.increaseAvailableCount(id, count);
    }
}

