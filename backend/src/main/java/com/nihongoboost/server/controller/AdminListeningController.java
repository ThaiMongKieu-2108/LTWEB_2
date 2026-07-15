package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.ListeningLessons;
import com.nihongoboost.server.repository.ListeningLessonsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/listening")
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {
        RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS
})
public class AdminListeningController {

    @Autowired
    private ListeningLessonsRepository listeningLessonsRepository;

    @GetMapping
    public List<ListeningLessons> getAll() {
        return listeningLessonsRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody ListeningLessons lesson) {
        if (lesson.getLevelId() == null || lesson.getLevelId() < 1 || lesson.getLevelId() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        return ResponseEntity.ok(listeningLessonsRepository.save(lesson));
    }

    @PostMapping("/bulk")
    public ResponseEntity<?> createLessonsBulk(@RequestBody List<ListeningLessons> lessons) {
        for (ListeningLessons l : lessons) {
            if (l.getLevelId() == null || l.getLevelId() < 1 || l.getLevelId() > 5) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5 cho bài: " + l.getTitle()));
            }
            if (l.getTitle() == null || l.getTitle().isBlank() || 
                l.getAudioUrl() == null || l.getAudioUrl().isBlank() || 
                l.getTranscript() == null || l.getTranscript().isBlank()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Tiêu đề, đường dẫn âm thanh và nội dung bài nghe không được để trống."));
            }
        }
        List<ListeningLessons> saved = listeningLessonsRepository.saveAll(lessons);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody ListeningLessons updated) {
        if (updated.getLevelId() == null || updated.getLevelId() < 1 || updated.getLevelId() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        return listeningLessonsRepository.findById(id)
                .map(lesson -> {
                    lesson.setTitle(updated.getTitle());
                    lesson.setAudioUrl(updated.getAudioUrl());
                    lesson.setTranscript(updated.getTranscript());
                    lesson.setLevelId(updated.getLevelId());
                    return ResponseEntity.ok(listeningLessonsRepository.save(lesson));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (listeningLessonsRepository.existsById(id)) {
            listeningLessonsRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}