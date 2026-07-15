package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.User;
import com.nihongoboost.server.repository.UserRepository;
import com.nihongoboost.server.security.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");

        if (email == null || email.isBlank() || password == null || password.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email và mật khẩu không được để trống."));
        }

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Email hoặc mật khẩu không chính xác."));
        }

        User user = userOpt.get();
        if (!password.equals(user.getPasswordHash())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Email hoặc mật khẩu không chính xác."));
        }

        if ("INACTIVE".equalsIgnoreCase(user.getStatus())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", "Tài khoản của bạn đã bị khóa."));
        }

        user.setToken(tokenService.generateToken(user.getUserID()));
        user.setPasswordHash(null);
        return ResponseEntity.ok(user);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> userInfo) {
        String fullName = userInfo.get("fullName");
        String email = userInfo.get("email");
        String password = userInfo.get("password");

        if (fullName == null || fullName.isBlank() || 
            email == null || email.isBlank() || 
            password == null || password.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Vui lòng điền đầy đủ họ tên, email và mật khẩu."));
        }

        if (userRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email này đã được sử dụng để đăng ký tài khoản."));
        }

        User newUser = new User();
        newUser.setFullName(fullName);
        newUser.setEmail(email);
        newUser.setPasswordHash(password);
        newUser.setRoleID(3); // Mặc định quyền Học viên (Student)
        newUser.setStatus("ACTIVE"); // Đặt ACTIVE trực tiếp để có thể đăng nhập được ngay

        User saved = userRepository.save(newUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
