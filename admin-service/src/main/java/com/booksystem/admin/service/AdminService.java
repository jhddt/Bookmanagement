package com.booksystem.admin.service;

import com.booksystem.common.entity.Result;
import com.booksystem.admin.entity.Admin;
import com.booksystem.admin.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class AdminService {
    
    private static final Logger logger = LoggerFactory.getLogger(AdminService.class);
    
    @Autowired
    private AdminRepository adminRepository;
    
    public Result<List<Admin>> findAll() {
        try {
            List<Admin> admins = adminRepository.findAll();
            return Result.success(admins != null ? admins : new ArrayList<>());
        } catch (Exception e) {
            logger.error("查询管理员列表失败", e);
            return Result.error("查询失败: " + e.getMessage());
        }
    }
    
    public Result<Admin> findById(Long id) {
        Optional<Admin> admin = adminRepository.findById(id);
        return admin.map(Result::success)
                    .orElseGet(() -> Result.error("管理员不存在"));
    }
    
    public Result<Admin> findByUsername(String username) {
        Optional<Admin> admin = adminRepository.findByUsername(username);
        return admin.map(Result::success)
                    .orElseGet(() -> Result.error("管理员不存在"));
    }
    
    @Transactional
    public Result<Admin> save(Admin admin) {
        if (admin.getId() == null && adminRepository.existsByUsername(admin.getUsername())) {
            return Result.error("用户名已存在");
        }
        Admin saved = adminRepository.save(admin);
        return Result.success("保存成功", saved);
    }
    
    @Transactional
    public Result<Void> deleteById(Long id) {
        if (!adminRepository.existsById(id)) {
            return Result.error("管理员不存在");
        }
        adminRepository.deleteById(id);
        return Result.success();
    }
    
    @Transactional
    public Result<Admin> update(Admin admin) {
        if (admin.getId() == null) {
            return Result.error("管理员ID不能为空");
        }
        if (!adminRepository.existsById(admin.getId())) {
            return Result.error("管理员不存在");
        }
        Admin saved = adminRepository.save(admin);
        return Result.success("更新成功", saved);
    }
}

