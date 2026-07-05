package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Kế thừa JpaRepository để dùng sẵn hàm lấy và đếm dữ liệu
}