package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "srs_cards", indexes = {
        @Index(name = "idx_user_next_review", columnList = "user_id, next_review_date")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SRSCard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "srs_card_id")
    private Long srsCardID;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_srs_users"))
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vocabulary_id", nullable = false, foreignKey = @ForeignKey(name = "fk_srs_vocabularies"))
    private Vocabulary vocabulary;

    @Column(name = "ease_factor", nullable = false)
    private Double easeFactor = 2.5;

    @Column(name = "interval_days", nullable = false)
    private Integer interval = 0;

    @Column(name = "next_review_date", nullable = false)
    private LocalDateTime nextReviewDate;

    @Column(name = "last_review_date")
    private LocalDateTime lastReviewDate;
}