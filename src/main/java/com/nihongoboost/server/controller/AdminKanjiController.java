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
@CrossOrigin(origins = "*")
public class AdminKanjiController {

    @Autowired
    private KanjiRepository kanjiRepository;

    @GetMapping
    public List<Kanji> getAllKanjis() {
        return kanjiRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> createKanji(@RequestBody Kanji kanji) {
        if (kanji.getJlptLevelID() == null || kanji.getJlptLevelID() < 1 || kanji.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (kanji.getStrokeCount() == null || kanji.getStrokeCount() < 1) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Số nét vẽ phải lớn hơn 0."));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(kanjiRepository.save(kanji));
    }

    @PostMapping("/bulk")
    public ResponseEntity<?> createKanjisBulk(@RequestBody List<Kanji> kanjis) {
        for (Kanji k : kanjis) {
            if (k.getJlptLevelID() == null || k.getJlptLevelID() < 1 || k.getJlptLevelID() > 5) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5 cho chữ: " + k.getCharacter()));
            }
            if (k.getStrokeCount() == null || k.getStrokeCount() < 1) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Số nét vẽ phải lớn hơn 0 cho chữ: " + k.getCharacter()));
            }
            if (k.getCharacter() == null || k.getCharacter().isBlank() || 
                k.getMeaning() == null || k.getMeaning().isBlank()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Ký tự Hán tự và Nghĩa không được để trống."));
            }
        }
        List<Kanji> saved = kanjiRepository.saveAll(kanjis);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateKanji(@PathVariable Long id, @RequestBody Kanji kanji) {
        if (!kanjiRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        if (kanji.getJlptLevelID() == null || kanji.getJlptLevelID() < 1 || kanji.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (kanji.getStrokeCount() == null || kanji.getStrokeCount() < 1) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Số nét vẽ phải lớn hơn 0."));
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