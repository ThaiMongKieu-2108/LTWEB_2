package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "vocabularytopics")
@Data
public class Topic {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "TopicID")
    private Integer topicID;

    @Column(name = "TopicName", nullable = false, length = 100)
    private String name;

    @Column(name = "JLPTLevelID")
    private Integer jlptLevelID;
}
