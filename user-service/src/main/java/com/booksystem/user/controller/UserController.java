package com.booksystem.user.controller;

import com.booksystem.common.entity.Result;
import com.booksystem.user.entity.User;
import com.booksystem.user.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping
    public Result<List<User>> findAll() {
        return userService.findAll();
    }
    
    @GetMapping("/{id}")
    public Result<User> findById(@PathVariable Long id) {
        return userService.findById(id);
    }
    
    @GetMapping("/username/{username}")
    public Result<User> findByUsername(@PathVariable String username) {
        return userService.findByUsername(username);
    }
    
    @PostMapping
    public Result<User> save(@RequestBody User user) {
        return userService.save(user);
    }
    
    @PutMapping
    public Result<User> update(@RequestBody User user) {
        return userService.update(user);
    }
    
    @DeleteMapping("/{id}")
    public Result<Void> deleteById(@PathVariable Long id) {
        return userService.deleteById(id);
    }
}

