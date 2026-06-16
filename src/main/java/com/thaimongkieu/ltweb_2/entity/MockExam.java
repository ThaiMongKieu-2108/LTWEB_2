package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "mock_exams")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MockExam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "exam_id")
    private Long examID;

    @Column(name = "name", length = 255, nullable = false)
    private String name;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "level_id", nullable = false, foreignKey = @ForeignKey(name = "fk_exams_levels"))
    private JLPTLevel jlptLevel;

    @Column(name = "duration", nullable = false)
    private Integer duration;
}