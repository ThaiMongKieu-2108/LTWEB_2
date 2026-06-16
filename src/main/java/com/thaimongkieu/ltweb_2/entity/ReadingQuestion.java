package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "reading_questions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ReadingQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "question_id")
    private Long questionID;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reading_id", nullable = false, foreignKey = @ForeignKey(name = "fk_questions_reading"))
    private ReadingLesson readingLesson;

    @Column(name = "question_text", columnDefinition = "TEXT", nullable = false)
    private String questionText;

    @Column(name = "correct_answer", length = 10, nullable = false)
    private String correctAnswer;
}