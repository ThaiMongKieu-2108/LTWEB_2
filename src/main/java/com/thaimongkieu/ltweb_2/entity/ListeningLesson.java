package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "listening_lessons")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ListeningLesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "listening_id")
    private Long listeningID;

    @Column(name = "title", length = 255, nullable = false)
    private String title;

    @Column(name = "audio_url", length = 255, nullable = false)
    private String audioURL;

    @Column(name = "transcript", columnDefinition = "LONGTEXT")
    private String transcript;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "level_id", nullable = false, foreignKey = @ForeignKey(name = "fk_listening_levels"))
    private JLPTLevel jlptLevel;
}