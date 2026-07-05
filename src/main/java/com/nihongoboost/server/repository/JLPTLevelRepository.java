package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.JLPTLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JLPTLevelRepository extends JpaRepository<JLPTLevel, Integer> {
}