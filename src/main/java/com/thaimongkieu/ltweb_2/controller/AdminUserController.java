package com.thaimongkieu.ltweb_2.controller;

import com.thaimongkieu.ltweb_2.entity.User;
import com.thaimongkieu.ltweb_2.service.AdminUserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/users")
@RequiredArgsConstructor
@Tag(name = "1. Quản trị Người dùng", description = "Các API kết nối dữ liệu thật phục vụ trang quản trị Admin")
public class AdminUserController {

    private final AdminUserService adminUserService;

    @GetMapping
    @Operation(summary = "Lấy danh sách người dùng thật từ DB Laragon")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = adminUserService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    @PostMapping
    @Operation(summary = "Tạo mới một tài khoản người dùng")
    public ResponseEntity<?> createUser(@RequestBody User user) {
        try {
            User savedUser = adminUserService.createUser(user);
            return ResponseEntity.status(201).body(savedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/status")
    @Operation(summary = "Cập nhật trạng thái tài khoản (Chặn/Mở khóa)")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        try {
            User updatedUser = adminUserService.updateStatus(id, status);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa người dùng khỏi hệ thống")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        try {
            adminUserService.deleteUser(id);
            return ResponseEntity.ok("Xóa thành công người dùng có ID: " + id);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}