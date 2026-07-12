package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "reading_lessons")
@Getter
@Setter
public class ReadingLessons {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "reading_id")
    private Long readingId;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "LONGTEXT", nullable = false)
    private String content;

    @Column(name = "level_id", nullable = false)
    private Integer levelId;

    // Nếu muốn mapping trực tiếp Object với bảng JLPTLevel:
    // @ManyToOne
    // @JoinColumn(name = "level_id", insertable = false, updatable = false)
    // private JLPTLevel jlptLevel;
}