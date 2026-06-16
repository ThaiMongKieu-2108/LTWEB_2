package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "grammars")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Grammar {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "grammar_id")
    private Long grammarID;

    @Column(name = "pattern", length = 255, nullable = false)
    private String pattern;

    @Column(name = "meaning", length = 255, nullable = false)
    private String meaning;

    @Column(name = "explanation", columnDefinition = "TEXT", nullable = false)
    private String explanation;

    @Column(name = "example", columnDefinition = "TEXT", nullable = false)
    private String example;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "jlpt_level_id", nullable = false, foreignKey = @ForeignKey(name = "fk_grammar_levels"))
    private JLPTLevel jlptLevel;
}