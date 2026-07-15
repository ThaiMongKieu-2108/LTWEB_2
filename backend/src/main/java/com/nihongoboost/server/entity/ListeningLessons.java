package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "listening_lessons")
@Getter
@Setter
public class ListeningLessons {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "listening_id")
    private Long listeningId;

    @Column(nullable = false)
    private String title;

    @Column(name = "audio_url", nullable = false)
    private String audioUrl;

    @Column(columnDefinition = "LONGTEXT")
    private String transcript;

    @Column(name = "level_id", nullable = false)
    private Integer levelId;
}