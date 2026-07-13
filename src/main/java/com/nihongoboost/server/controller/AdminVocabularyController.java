package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.Vocabulary;
import com.nihongoboost.server.repository.VocabularyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/vocabularies")
@CrossOrigin(origins = "*")
public class AdminVocabularyController {

    @Autowired
    private VocabularyRepository vocabularyRepository;

    @GetMapping
    public List<Vocabulary> getAllVocabularies() {
        return vocabularyRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> createVocabulary(@RequestBody Vocabulary vocabulary) {
        if (vocabulary.getJlptLevelID() == null || vocabulary.getJlptLevelID() < 1 || vocabulary.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (vocabulary.getTopicID() == null || vocabulary.getTopicID() < 1) {
            vocabulary.setTopicID(1);
        }
        Vocabulary savedVocabulary = vocabularyRepository.save(vocabulary);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedVocabulary);
    }

    @PostMapping("/bulk")
    public ResponseEntity<?> createVocabulariesBulk(@RequestBody List<Vocabulary> vocabularies) {
        for (Vocabulary v : vocabularies) {
            if (v.getJlptLevelID() == null || v.getJlptLevelID() < 1 || v.getJlptLevelID() > 5) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5 cho từ: " + v.getWord()));
            }
            if (v.getTopicID() == null || v.getTopicID() < 1) {
                v.setTopicID(1);
            }
            if (v.getWord() == null || v.getWord().isBlank() || 
                v.getReading() == null || v.getReading().isBlank() || 
                v.getMeaning() == null || v.getMeaning().isBlank()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Các trường từ vựng, cách đọc, ý nghĩa không được trống."));
            }
        }
        List<Vocabulary> savedVocabularies = vocabularyRepository.saveAll(vocabularies);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedVocabularies);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateVocabulary(@PathVariable Long id, @RequestBody Vocabulary vocabulary) {
        if (!vocabularyRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        if (vocabulary.getJlptLevelID() == null || vocabulary.getJlptLevelID() < 1 || vocabulary.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (vocabulary.getTopicID() == null || vocabulary.getTopicID() < 1) {
            vocabulary.setTopicID(1);
        }

        vocabulary.setVocabularyID(id);
        Vocabulary updatedVocabulary = vocabularyRepository.save(vocabulary);
        return ResponseEntity.ok(updatedVocabulary);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVocabulary(@PathVariable Long id) {
        if (!vocabularyRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        vocabularyRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}