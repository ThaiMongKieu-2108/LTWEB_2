package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.ReadingLessons;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReadingLessonsRepository extends JpaRepository<ReadingLessons, Long> {
    // Bạn có thể viết thêm các hàm tìm kiếm theo level_id tại đây nếu cần
}