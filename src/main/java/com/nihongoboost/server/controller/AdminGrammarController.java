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
@CrossOrigin(origins = "http://localhost:5173")
public class AdminGrammarController {

    @Autowired
    private GrammarRepository grammarRepository;

    @GetMapping
    public List<Grammar> getAllGrammars() {
        return grammarRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Grammar> createGrammar(@RequestBody Grammar grammar) {
        return ResponseEntity.status(HttpStatus.CREATED).body(grammarRepository.save(grammar));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Grammar> updateGrammar(@PathVariable Long id, @RequestBody Grammar grammar) {
        if (!grammarRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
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