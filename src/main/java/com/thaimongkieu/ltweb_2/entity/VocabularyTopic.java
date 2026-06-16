package com.thaimongkieu.ltweb_2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "vocabulary_topics")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class VocabularyTopic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "topic_id")
    private Integer topicID;

    @Column(name = "topic_name", length = 100, nullable = false)
    private String topicName;
}