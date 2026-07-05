package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.JLPTLevel;
import com.nihongoboost.server.repository.JLPTLevelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/levels")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminJLPTController {

    @Autowired
    private JLPTLevelRepository levelRepository;

    @GetMapping
    public List<JLPTLevel> getAllLevels() {
        return levelRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<JLPTLevel> createLevel(@RequestBody JLPTLevel level) {
        return ResponseEntity.status(HttpStatus.CREATED).body(levelRepository.save(level));
    }

    @PutMapping("/{id}")
    public ResponseEntity<JLPTLevel> updateLevel(@PathVariable Integer id, @RequestBody JLPTLevel level) {
        if (!levelRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        level.setLevelID(id);
        return ResponseEntity.ok(levelRepository.save(level));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLevel(@PathVariable Integer id) {
        if (!levelRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        levelRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}