package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Vocabularies")
@Data
public class Vocabulary {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "VocabularyID")
    private Long vocabularyID;

    @Column(name = "Word", nullable = false, length = 100)
    private String word;

    @Column(name = "Reading", nullable = false, length = 150)
    private String reading;

    @Column(name = "Meaning", nullable = false, columnDefinition = "TEXT")
    private String meaning;

    @Column(name = "Example", columnDefinition = "TEXT")
    private String example;

    @Column(name = "JLPTLevelID", nullable = false)
    private Integer jlptLevelID;

    @Column(name = "TopicID")
    private Integer topicID;
}