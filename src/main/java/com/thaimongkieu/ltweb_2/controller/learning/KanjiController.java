package com.thaimongkieu.ltweb_2.controller.learning;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/kanjis")
@Tag(name = "3. Quản lý Hán tự Kanji", description = "API biên soạn chi tiết cấu trúc chữ Kanji, bộ thủ và âm đọc")
public class KanjiController {

    @GetMapping
    @Operation(summary = "Lấy danh sách chữ Kanji")
    public ResponseEntity<?> getAllKanjis() {
        return ResponseEntity.ok("Danh sách Kanji");
    }

    @PostMapping
    @Operation(summary = "Thêm mới chữ Kanji")
    public ResponseEntity<?> createKanji() {
        return ResponseEntity.status(201).body("Thêm Kanji thành công");
    }

    @PutMapping("/{id}")
    @Operation(summary = "Sửa đổi thông tin chiết tự Kanji")
    public ResponseEntity<?> updateKanji(@PathVariable Long id) {
        return ResponseEntity.ok("Cập nhật thành công Kanji");
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa ký tự chữ Hán")
    public ResponseEntity<?> deleteKanji(@PathVariable Long id) {
        return ResponseEntity.ok("Xóa Kanji thành công");
    }
}