package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.User;
import com.nihongoboost.server.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*") // Giải quyết triệt để lỗi chặn CORS từ cổng 5173
public class AdminDashboardController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/users/count")
    public long getTotalUsers() {
        return userRepository.count();
    }

    @PostMapping("/users")
    public ResponseEntity<?> createUser(@RequestBody User user) {
        // Xử lý logic gán Mật khẩu
        if (user.getPassword() != null && !user.getPassword().isBlank()) {
            user.setPasswordHash(user.getPassword()); // Lưu ý: Nên tích hợp bCryptPasswordEncoder tại đây về sau
        } else if (user.getPasswordHash() != null && !user.getPasswordHash().isBlank()) {
            user.setPasswordHash(user.getPasswordHash());
        } else {
            return ResponseEntity.badRequest().body("Mật khẩu không được để trống");
        }

        // Đồng bộ trạng thái mặc định theo DB mô tả
        if (user.getStatus() == null || user.getStatus().isBlank()) {
            user.setStatus("PENDING");
        } else {
            user.setStatus(user.getStatus().toUpperCase());
        }

        // Đảm bảo không bị trống trường RoleID bắt buộc
        if (user.getRoleID() == null) {
            user.setRoleID(3); // Mặc định là Student nếu không truyền lên
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(userRepository.save(user));
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        User existing = userRepository.findById(id).orElseThrow();

        if (user.getFullName() != null) {
            existing.setFullName(user.getFullName());
        }
        if (user.getEmail() != null) {
            existing.setEmail(user.getEmail());
        }

        // Cập nhật mật khẩu nếu người dùng nhập mới trên Form sửa
        if (user.getPassword() != null && !user.getPassword().isBlank()) {
            existing.setPasswordHash(user.getPassword());
        } else if (user.getPasswordHash() != null && !user.getPasswordHash().isBlank()) {
            existing.setPasswordHash(user.getPasswordHash());
        }

        if (user.getAvatar() != null) {
            existing.setAvatar(user.getAvatar());
        }
        if (user.getStatus() != null) {
            existing.setStatus(user.getStatus().toUpperCase());
        }

        // BỔ SUNG: Cho phép thay đổi quyền (RoleID) khi thực hiện cập nhật người dùng
        if (user.getRoleID() != null) {
            existing.setRoleID(user.getRoleID());
        }

        return ResponseEntity.ok(userRepository.save(existing));
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}