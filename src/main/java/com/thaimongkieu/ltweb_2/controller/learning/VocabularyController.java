package com.thaimongkieu.ltweb_2.controller.learning;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/vocabularies")
@Tag(name = "2. Quản lý Từ vựng & Chủ đề", description = "API quản trị kho từ vựng và chủ đề hệ thống")
public class VocabularyController {

    @GetMapping
    @Operation(summary = "Lấy danh sách từ vựng", description = "Truy xuất kho dữ liệu từ vựng thô hệ thống")
    public ResponseEntity<?> getAllVocabularies() {
        return ResponseEntity.ok("Danh sách từ vựng từ DB Laragon");
    }

    @PostMapping
    @Operation(summary = "Thêm từ vựng mới")
    public ResponseEntity<?> createVocabulary() {
        return ResponseEntity.status(201).body("Thêm từ vựng thành công");
    }

    @PutMapping("/{id}")
    @Operation(summary = "Cập nhật thông tin từ vựng")
    public ResponseEntity<?> updateVocabulary(@PathVariable Long id) {
        return ResponseEntity.ok("Cập nhật từ vựng ID: " + id);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa từ vựng khỏi hệ thống")
    public ResponseEntity<?> deleteVocabulary(@PathVariable Long id) {
        return ResponseEntity.ok("Xóa từ vựng ID: " + id);
    }

    @GetMapping("/topics")
    @Operation(summary = "Lấy toàn bộ chủ đề từ vựng", description = "Phục vụ hiển thị danh sách thẻ thả xuống (Dropdown) trên giao diện")
    public ResponseEntity<?> getAllTopics() {
        return ResponseEntity.ok("Danh sách chủ đề từ vựng");
    }
}