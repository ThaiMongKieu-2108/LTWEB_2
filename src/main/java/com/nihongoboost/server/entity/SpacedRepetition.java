package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "SpacedRepetitions")
@Data
public class SpacedRepetition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "SrsID")
    private Long srsID;

    @Column(name = "UserID", nullable = false)
    private Long userID;

    @Column(name = "ItemType", nullable = false, length = 50)
    private String itemType; // "VOCABULARY", "KANJI", "GRAMMAR"

    @Column(name = "ItemID", nullable = false)
    private Long itemID;

    @Column(name = "Repetitions", nullable = false)
    private Integer repetitions = 0;

    @Column(name = "EaseFactor", nullable = false)
    private Double easeFactor = 2.5;

    @Column(name = "IntervalDays", nullable = false)
    private Integer intervalDays = 0;

    @Column(name = "NextReviewDate", nullable = false)
    private LocalDateTime nextReviewDate;

    @Column(name = "LastReviewed")
    private LocalDateTime lastReviewed;

    @PrePersist
    public void prePersist() {
        if (nextReviewDate == null) {
            nextReviewDate = LocalDateTime.now();
        }
        if (repetitions == null) {
            repetitions = 0;
        }
        if (easeFactor == null) {
            easeFactor = 2.5;
        }
        if (intervalDays == null) {
            intervalDays = 0;
        }
    }
}
