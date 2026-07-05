package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.Kanji;
import com.nihongoboost.server.repository.KanjiRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/kanjis")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminKanjiController {

    @Autowired
    private KanjiRepository kanjiRepository;

    @GetMapping
    public List<Kanji> getAllKanjis() {
        return kanjiRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Kanji> createKanji(@RequestBody Kanji kanji) {
        return ResponseEntity.status(HttpStatus.CREATED).body(kanjiRepository.save(kanji));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Kanji> updateKanji(@PathVariable Long id, @RequestBody Kanji kanji) {
        if (!kanjiRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        kanji.setKanjiID(id);
        return ResponseEntity.ok(kanjiRepository.save(kanji));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteKanji(@PathVariable Long id) {
        if (!kanjiRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        kanjiRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}