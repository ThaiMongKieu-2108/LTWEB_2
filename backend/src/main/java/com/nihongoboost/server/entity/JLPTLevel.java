package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "JLPTLevels")
@Data
public class JLPTLevel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "LevelID")
    private Integer levelID;

    @Column(name = "LevelName", nullable = false, unique = true, length = 10)
    private String levelName;
}