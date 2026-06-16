package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "kanjis")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Kanji {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "kanji_id")
    private Long kanjiID;

    @Column(name = "character_word", length = 10, nullable = false, unique = true)
    private String character;

    @Column(name = "meaning", length = 255, nullable = false)
    private String meaning;

    @Column(name = "onyomi", length = 150)
    private String onyomi;

    @Column(name = "kunyomi", length = 150)
    private String kunyomi;

    @Column(name = "stroke_count", nullable = false)
    private Integer strokeCount;

    @Column(name = "radical", length = 20, nullable = false)
    private String radical;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "jlpt_level_id", nullable = false, foreignKey = @ForeignKey(name = "fk_kanji_levels"))
    private JLPTLevel jlptLevel;
}