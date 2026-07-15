package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.Grammar;
import com.nihongoboost.server.repository.GrammarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/grammars")
@CrossOrigin(origins = "*")
public class AdminGrammarController {

    @Autowired
    private GrammarRepository grammarRepository;

    @GetMapping
    public List<Grammar> getAllGrammars() {
        return grammarRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> createGrammar(@RequestBody Grammar grammar) {
        if (grammar.getJlptLevelID() == null || grammar.getJlptLevelID() < 1 || grammar.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(grammarRepository.save(grammar));
    }

    @PostMapping("/bulk")
    public ResponseEntity<?> createGrammarsBulk(@RequestBody List<Grammar> grammars) {
        for (Grammar g : grammars) {
            if (g.getJlptLevelID() == null || g.getJlptLevelID() < 1 || g.getJlptLevelID() > 5) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5 cho mẫu: " + g.getPattern()));
            }
            if (g.getPattern() == null || g.getPattern().isBlank() || 
                g.getMeaning() == null || g.getMeaning().isBlank() || 
                g.getExplanation() == null || g.getExplanation().isBlank() || 
                g.getExample() == null || g.getExample().isBlank()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Các trường cấu trúc, ý nghĩa, giải thích và ví dụ không được để trống."));
            }
        }
        List<Grammar> saved = grammarRepository.saveAll(grammars);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateGrammar(@PathVariable Long id, @RequestBody Grammar grammar) {
        if (!grammarRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        if (grammar.getJlptLevelID() == null || grammar.getJlptLevelID() < 1 || grammar.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        grammar.setGrammarID(id);
        return ResponseEntity.ok(grammarRepository.save(grammar));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGrammar(@PathVariable Long id) {
        if (!grammarRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        grammarRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}