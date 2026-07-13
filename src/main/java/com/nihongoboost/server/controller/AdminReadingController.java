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
    public ResponseEntity<?> createLesson(@RequestBody ReadingLessons lesson) {
        if (lesson.getLevelId() == null || lesson.getLevelId() < 1 || lesson.getLevelId() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        return ResponseEntity.ok(readingLessonsRepository.save(lesson));
    }

    // 2.1 THÊM BÀI ĐỌC HÀNG LOẠT
    @PostMapping("/bulk")
    public ResponseEntity<?> createLessonsBulk(@RequestBody List<ReadingLessons> lessons) {
        for (ReadingLessons l : lessons) {
            if (l.getLevelId() == null || l.getLevelId() < 1 || l.getLevelId() > 5) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5 cho bài: " + l.getTitle()));
            }
            if (l.getTitle() == null || l.getTitle().isBlank() || 
                l.getContent() == null || l.getContent().isBlank()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Tiêu đề và nội dung bài đọc không được để trống."));
            }
        }
        List<ReadingLessons> saved = readingLessonsRepository.saveAll(lessons);
        return ResponseEntity.ok(saved);
    }

    // 3. CẬP NHẬT (SỬA) BÀI ĐỌC THEO ID
    @PutMapping("/{id}")
    public ResponseEntity<?> updateLesson(@PathVariable Long id,
            @RequestBody ReadingLessons updatedLesson) {
        if (updatedLesson.getLevelId() == null || updatedLesson.getLevelId() < 1 || updatedLesson.getLevelId() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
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