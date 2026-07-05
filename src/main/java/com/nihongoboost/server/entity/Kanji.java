package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Kanjis")
@Data
public class Kanji {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "KanjiID")
    private Long kanjiID;

    @Column(name = "`Character`", nullable = false, unique = true, length = 10)
    private String character;

    @Column(name = "Meaning", nullable = false, length = 255)
    private String meaning;

    @Column(name = "Onyomi", length = 150)
    private String onyomi;

    @Column(name = "Kunyomi", length = 150)
    private String kunyomi;

    @Column(name = "StrokeCount", nullable = false)
    private Integer strokeCount;

    @Column(name = "Radical", nullable = false, length = 20)
    private String radical;

    @Column(name = "JLPTLevelID", nullable = false)
    private Integer jlptLevelID;
}