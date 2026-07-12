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
    public ResponseEntity<ListeningLessons> create(@RequestBody ListeningLessons lesson) {
        return ResponseEntity.ok(listeningLessonsRepository.save(lesson));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ListeningLessons> update(@PathVariable Long id, @RequestBody ListeningLessons updated) {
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