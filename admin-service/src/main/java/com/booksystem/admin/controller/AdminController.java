package com.booksystem.admin.controller;

import com.booksystem.common.entity.Result;
import com.booksystem.admin.entity.Admin;
import com.booksystem.admin.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admins")
public class AdminController {
    
    @Autowired
    private AdminService adminService;
    
    @GetMapping
    public Result<List<Admin>> findAll() {
        return adminService.findAll();
    }
    
    @GetMapping("/{id}")
    public Result<Admin> findById(@PathVariable Long id) {
        return adminService.findById(id);
    }
    
    @GetMapping("/username/{username}")
    public Result<Admin> findByUsername(@PathVariable String username) {
        return adminService.findByUsername(username);
    }
    
    @PostMapping
    public Result<Admin> save(@RequestBody Admin admin) {
        return adminService.save(admin);
    }
    
    @PutMapping
    public Result<Admin> update(@RequestBody Admin admin) {
        return adminService.update(admin);
    }
    
    @DeleteMapping("/{id}")
    public Result<Void> deleteById(@PathVariable Long id) {
        return adminService.deleteById(id);
    }
}

