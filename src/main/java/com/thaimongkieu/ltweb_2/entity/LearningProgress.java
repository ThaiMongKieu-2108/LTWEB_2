package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "learning_progress")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LearningProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "progress_id")
    private Long progressID;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true, foreignKey = @ForeignKey(name = "fk_progress_users"))
    private User user;

    @Column(name = "vocabulary_learned", nullable = false)
    private Integer vocabularyLearned = 0;

    @Column(name = "kanji_learned", nullable = false)
    private Integer kanjiLearned = 0;

    @Column(name = "grammar_completed", nullable = false)
    private Integer grammarCompleted = 0;

    @Column(name = "total_study_time", nullable = false)
    private Integer totalStudyTime = 0;
}