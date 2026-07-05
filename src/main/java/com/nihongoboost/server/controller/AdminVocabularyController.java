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
@CrossOrigin(origins = "http://localhost:5173")
public class AdminVocabularyController {

    @Autowired
    private VocabularyRepository vocabularyRepository;

    @GetMapping
    public List<Vocabulary> getAllVocabularies() {
        return vocabularyRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Vocabulary> createVocabulary(@RequestBody Vocabulary vocabulary) {
        Vocabulary savedVocabulary = vocabularyRepository.save(vocabulary);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedVocabulary);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vocabulary> updateVocabulary(@PathVariable Long id, @RequestBody Vocabulary vocabulary) {
        if (!vocabularyRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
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