package com.booksystem.book.service;

import com.booksystem.common.entity.Result;
import com.booksystem.book.entity.Book;
import com.booksystem.book.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class BookService {
    
    private static final Logger logger = LoggerFactory.getLogger(BookService.class);
    
    @Autowired
    private BookRepository bookRepository;
    
    public Result<List<Book>> findAll() {
        try {
            return Result.success(bookRepository.findAll());
        } catch (Exception e) {
            logger.error("查询图书列表失败", e);
            return Result.error("查询图书列表失败: " + e.getMessage());
        }
    }
    
    public Result<Book> findById(Long id) {
        Optional<Book> book = bookRepository.findById(id);
        return book.map(Result::success)
                   .orElseGet(() -> Result.error("图书不存在"));
    }
    
    public Result<Book> findByIsbn(String isbn) {
        Optional<Book> book = bookRepository.findByIsbn(isbn);
        return book.map(Result::success)
                   .orElseGet(() -> Result.error("图书不存在"));
    }
    
    public Result<List<Book>> search(String keyword) {
        try {
            return Result.success(bookRepository.searchByKeyword(keyword));
        } catch (Exception e) {
            logger.error("搜索图书失败", e);
            return Result.error("搜索图书失败: " + e.getMessage());
        }
    }
    
    @Transactional
    public Result<Book> save(Book book) {
        try {
            if (book.getId() == null && bookRepository.existsByIsbn(book.getIsbn())) {
                return Result.error("ISBN已存在");
            }
            if (book.getAvailableCount() == null) {
                book.setAvailableCount(book.getTotalCount());
            }
            Book saved = bookRepository.save(book);
            return Result.success("保存成功", saved);
        } catch (Exception e) {
            logger.error("保存图书失败", e);
            return Result.error("保存图书失败: " + e.getMessage());
        }
    }
    
    @Transactional
    public Result<Void> deleteById(Long id) {
        if (!bookRepository.existsById(id)) {
            return Result.error("图书不存在");
        }
        bookRepository.deleteById(id);
        return Result.success();
    }
    
    @Transactional
    public Result<Book> update(Book book) {
        if (book.getId() == null) {
            return Result.error("图书ID不能为空");
        }
        if (!bookRepository.existsById(book.getId())) {
            return Result.error("图书不存在");
        }
        Book saved = bookRepository.save(book);
        return Result.success("更新成功", saved);
    }
    
    @Transactional
    public Result<Book> decreaseAvailableCount(Long id, Integer count) {
        Optional<Book> bookOpt = bookRepository.findById(id);
        if (!bookOpt.isPresent()) {
            return Result.error("图书不存在");
        }
        Book book = bookOpt.get();
        if (book.getAvailableCount() < count) {
            return Result.error("可借数量不足");
        }
        book.setAvailableCount(book.getAvailableCount() - count);
        Book saved = bookRepository.save(book);
        return Result.success(saved);
    }
    
    @Transactional
    public Result<Book> increaseAvailableCount(Long id, Integer count) {
        Optional<Book> bookOpt = bookRepository.findById(id);
        if (!bookOpt.isPresent()) {
            return Result.error("图书不存在");
        }
        Book book = bookOpt.get();
        if (book.getAvailableCount() + count > book.getTotalCount()) {
            return Result.error("归还数量超过总数量");
        }
        book.setAvailableCount(book.getAvailableCount() + count);
        Book saved = bookRepository.save(book);
        return Result.success(saved);
    }
}

