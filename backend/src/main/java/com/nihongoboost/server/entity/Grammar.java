package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Grammars")
@Data
public class Grammar {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "GrammarID")
    private Long grammarID;

    @Column(name = "Pattern", nullable = false, length = 255)
    private String pattern;

    @Column(name = "Meaning", nullable = false, length = 255)
    private String meaning;

    @Column(name = "Explanation", nullable = false, columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "Example", nullable = false, columnDefinition = "TEXT")
    private String example;

    @Column(name = "JLPTLevelID", nullable = false)
    private Integer jlptLevelID;
}