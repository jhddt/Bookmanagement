package com.booksystem.borrow.feign;

import com.booksystem.common.entity.Result;
import com.booksystem.common.entity.Book;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "book-service")
public interface BookServiceClient {
    @GetMapping("/api/books/{id}")
    Result<Book> getBookById(@PathVariable("id") Long id);
    
    @PutMapping("/api/books/{id}/decrease")
    Result<Book> decreaseAvailableCount(@PathVariable("id") Long id, @RequestParam("count") Integer count);
    
    @PutMapping("/api/books/{id}/increase")
    Result<Book> increaseAvailableCount(@PathVariable("id") Long id, @RequestParam("count") Integer count);
}

