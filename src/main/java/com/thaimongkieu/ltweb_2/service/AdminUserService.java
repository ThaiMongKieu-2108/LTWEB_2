package com.thaimongkieu.ltweb_2.service;

import com.thaimongkieu.ltweb_2.entity.User;
import com.thaimongkieu.ltweb_2.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor // Lombok tự sinh Constructor cho userRepository để inject tự động
public class AdminUserService {

    private final UserRepository userRepository;

    // 1. Lấy toàn bộ danh sách người dùng từ Database thật dưới Laragon
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // 2. Xử lý nghiệp vụ tạo mới người dùng
    public User createUser(User user) {
        // Nghiệp vụ: Kiểm tra trùng lặp email
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email này đã tồn tại trên hệ thống dữ liệu!");
        }

        // Nghiệp vụ: Giả lập băm mật khẩu (sau này bạn sẽ dùng BCryptPasswordEncoder)
        String rawPassword = user.getPasswordHash();
        user.setPasswordHash("{bcrypt}" + rawPassword);

        // Lưu xuống Database
        return userRepository.save(user);
    }

    // 3. Xử lý nghiệp vụ cập nhật trạng thái tài khoản (ACTIVE/BANNED)
    public User updateStatus(Long id, String status) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng có ID: " + id));

        user.setStatus(status);
        return userRepository.save(user);
    }

    // 4. Xử lý nghiệp vụ xóa tài khoản khỏi hệ thống
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("Không thể xóa! Người dùng không tồn tại.");
        }
        userRepository.deleteById(id);
    }
}