package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.Topic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TopicRepository extends JpaRepository<Topic, Integer> {
    List<Topic> findByJlptLevelID(Integer jlptLevelID);
}
