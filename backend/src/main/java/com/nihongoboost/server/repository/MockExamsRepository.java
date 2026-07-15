package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.MockExams;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MockExamsRepository extends JpaRepository<MockExams, Long> {

    List<MockExams> findByLevelId(Integer levelId);

    List<MockExams> findByNameContainingIgnoreCase(String keyword);
}