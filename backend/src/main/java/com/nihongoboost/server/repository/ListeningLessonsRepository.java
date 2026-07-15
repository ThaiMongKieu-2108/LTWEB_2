package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.ListeningLessons;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ListeningLessonsRepository extends JpaRepository<ListeningLessons, Long> {
}