package com.thaimongkieu.ltweb_2.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/skills")
@Tag(name = "5. Quản lý Nghe - Đọc (Skills)", description = "API quản lý bài đọc dài (Dokkai) và tệp tin âm thanh số bài nghe (Choukai)")
public class SkillLessonController {

    @GetMapping("/reading")
    @Operation(summary = "Lấy danh sách ngữ liệu bài đọc hiểu")
    public ResponseEntity<?> getAllReadingLessons() {
        return ResponseEntity.ok("Danh sách bài đọc");
    }

    @PostMapping("/reading")
    @Operation(summary = "Tạo văn bản ngữ liệu đọc hiểu và bộ câu hỏi trắc nghiệm")
    public ResponseEntity<?> createReadingLesson() {
        return ResponseEntity.status(201).body("Tạo bài đọc hiểu mới thành công");
    }

    @GetMapping("/listening")
    @Operation(summary = "Lấy danh sách tệp audio bài nghe")
    public ResponseEntity<?> getAllListeningLessons() {
        return ResponseEntity.ok("Danh sách bài nghe");
    }

    @PostMapping("/listening")
    @Operation(summary = "Tải lên tệp âm thanh bài nghe mới (.mp3 URL)")
    public ResponseEntity<?> createListeningLesson() {
        return ResponseEntity.status(201).body("Tải lên bài nghe mới thành công");
    }
}