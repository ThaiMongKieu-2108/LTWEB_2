package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.Topic;
import com.nihongoboost.server.repository.TopicRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/topics")
@CrossOrigin(origins = "*")
public class AdminTopicController {

    @Autowired
    private TopicRepository topicRepository;

    @GetMapping
    public List<Topic> getAllTopics() {
        return topicRepository.findAll();
    }

    @GetMapping("/level/{levelID}")
    public List<Topic> getTopicsByLevel(@PathVariable Integer levelID) {
        return topicRepository.findByJlptLevelID(levelID);
    }

    @PostMapping
    public ResponseEntity<?> createTopic(@RequestBody Topic topic) {
        if (topic.getJlptLevelID() == null || topic.getJlptLevelID() < 1 || topic.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (topic.getName() == null || topic.getName().isBlank()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Tên chủ đề không được trống."));
        }
        Topic saved = topicRepository.save(topic);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTopic(@PathVariable Integer id, @RequestBody Topic topic) {
        if (!topicRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        if (topic.getJlptLevelID() == null || topic.getJlptLevelID() < 1 || topic.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (topic.getName() == null || topic.getName().isBlank()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Tên chủ đề không được trống."));
        }
        topic.setTopicID(id);
        Topic updated = topicRepository.save(topic);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTopic(@PathVariable Integer id) {
        if (!topicRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        topicRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
