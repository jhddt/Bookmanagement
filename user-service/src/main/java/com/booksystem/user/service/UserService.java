package com.booksystem.user.service;

import com.booksystem.common.entity.Result;
import com.booksystem.user.entity.User;
import com.booksystem.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;
import java.util.ArrayList;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class UserService {
    
    private static final Logger logger = LoggerFactory.getLogger(UserService.class);
    
    @Autowired
    private UserRepository userRepository;
    
    public Result<List<User>> findAll() {
        try {
            List<User> users = userRepository.findAll();
            return Result.success(users != null ? users : new ArrayList<>());
        } catch (Exception e) {
            logger.error("查询用户列表失败", e);
            return Result.error("查询失败: " + e.getMessage());
        }
    }
    
    public Result<User> findById(Long id) {
        Optional<User> user = userRepository.findById(id);
        return user.map(Result::success)
                   .orElseGet(() -> Result.error("用户不存在"));
    }
    
    public Result<User> findByUsername(String username) {
        Optional<User> user = userRepository.findByUsername(username);
        return user.map(Result::success)
                   .orElseGet(() -> Result.error("用户不存在"));
    }
    
    @Transactional
    public Result<User> save(User user) {
        if (user.getId() == null && userRepository.existsByUsername(user.getUsername())) {
            return Result.error("用户名已存在");
        }
        User saved = userRepository.save(user);
        return Result.success("保存成功", saved);
    }
    
    @Transactional
    public Result<Void> deleteById(Long id) {
        if (!userRepository.existsById(id)) {
            return Result.error("用户不存在");
        }
        userRepository.deleteById(id);
        return Result.success();
    }
    
    @Transactional
    public Result<User> update(User user) {
        if (user.getId() == null) {
            return Result.error("用户ID不能为空");
        }
        if (!userRepository.existsById(user.getId())) {
            return Result.error("用户不存在");
        }
        User saved = userRepository.save(user);
        return Result.success("更新成功", saved);
    }
}

