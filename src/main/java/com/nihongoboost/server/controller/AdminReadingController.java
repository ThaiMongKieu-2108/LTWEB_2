package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.ReadingLessons;
import com.nihongoboost.server.repository.ReadingLessonsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/reading")
// Cho phép đầy đủ các phương thức để tránh lỗi CORS khi React gửi PUT/DELETE
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {
        RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS
})
public class AdminReadingController {

    @Autowired
    private ReadingLessonsRepository readingLessonsRepository;

    // 1. LẤY DANH SÁCH BÀI ĐỌC
    @GetMapping
    public List<ReadingLessons> getAllLessons() {
        return readingLessonsRepository.findAll();
    }

    // 2. THÊM MỚI BÀI ĐỌC
    @PostMapping
    public ResponseEntity<ReadingLessons> createLesson(@RequestBody ReadingLessons lesson) {
        return ResponseEntity.ok(readingLessonsRepository.save(lesson));
    }

    // 3. CẬP NHẬT (SỬA) BÀI ĐỌC THEO ID
    @PutMapping("/{id}")
    public ResponseEntity<ReadingLessons> updateLesson(@PathVariable Long id,
            @RequestBody ReadingLessons updatedLesson) {
        return readingLessonsRepository.findById(id)
                .map(lesson -> {
                    lesson.setTitle(updatedLesson.getTitle());
                    lesson.setContent(updatedLesson.getContent());
                    lesson.setLevelId(updatedLesson.getLevelId());
                    return ResponseEntity.ok(readingLessonsRepository.save(lesson));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. XÓA BÀI ĐỌC THEO ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLesson(@PathVariable Long id) {
        if (readingLessonsRepository.existsById(id)) {
            readingLessonsRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}