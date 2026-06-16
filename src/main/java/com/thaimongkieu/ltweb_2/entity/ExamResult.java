package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "exam_results")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ExamResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "result_id")
    private Long resultID;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, foreignKey = @ForeignKey(name = "fk_results_users"))
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "exam_id", nullable = false, foreignKey = @ForeignKey(name = "fk_results_exams"))
    private MockExam mockExam;

    @Column(name = "score", nullable = false)
    private Integer score;

    @Column(name = "submit_date", nullable = false)
    private LocalDateTime submitDate;

    @PrePersist
    protected void onSubmit() {
        this.submitDate = LocalDateTime.now();
    }
}