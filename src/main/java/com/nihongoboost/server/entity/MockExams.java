package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "mock_exams")
@Getter
@Setter
public class MockExams {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "exam_id")
    private Long examId;

    @Column(nullable = false)
    private String name;

    @Column(name = "level_id", nullable = false)
    private Integer levelId;

    @Column(nullable = false)
    private Integer duration;
}