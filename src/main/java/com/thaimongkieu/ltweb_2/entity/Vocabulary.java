package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "vocabularies")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Vocabulary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "vocabulary_id")
    private Long vocabularyID;

    @Column(name = "word", length = 100, nullable = false)
    private String word;

    @Column(name = "reading", length = 150, nullable = false)
    private String reading;

    @Column(name = "meaning", columnDefinition = "TEXT", nullable = false)
    private String meaning;

    @Column(name = "example", columnDefinition = "TEXT")
    private String example;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "jlpt_level_id", nullable = false, foreignKey = @ForeignKey(name = "fk_vocab_levels"))
    private JLPTLevel jlptLevel;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id", foreignKey = @ForeignKey(name = "fk_vocab_topics"))
    private VocabularyTopic vocabularyTopic;
}