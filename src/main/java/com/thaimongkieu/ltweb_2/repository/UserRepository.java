package com.thaimongkieu.ltweb_2.repository;

import com.thaimongkieu.ltweb_2.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Viết thêm hàm kiểm tra trùng lặp Email khi đăng ký/tạo mới tài khoản
    boolean existsByEmail(String email);

    // Tìm kiếm người dùng dựa trên email
    Optional<User> findByEmail(String email);
}