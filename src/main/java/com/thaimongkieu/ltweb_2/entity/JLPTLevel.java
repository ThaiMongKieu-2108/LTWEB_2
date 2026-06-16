package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "jlpt_levels")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class JLPTLevel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "level_id")
    private Integer levelID;

    @Column(name = "level_name", length = 10, nullable = false, unique = true)
    private String levelName;
}