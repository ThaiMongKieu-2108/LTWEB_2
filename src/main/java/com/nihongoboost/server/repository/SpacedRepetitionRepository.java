package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.SpacedRepetition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface SpacedRepetitionRepository extends JpaRepository<SpacedRepetition, Long> {
    
    Optional<SpacedRepetition> findByUserIDAndItemTypeAndItemID(Long userID, String itemType, Long itemID);
    
    List<SpacedRepetition> findByUserIDAndItemTypeAndNextReviewDateBefore(Long userID, String itemType, LocalDateTime nextReviewDate);
    
    List<SpacedRepetition> findByUserIDAndNextReviewDateBefore(Long userID, LocalDateTime nextReviewDate);
    
    List<SpacedRepetition> findByUserID(Long userID);
}
