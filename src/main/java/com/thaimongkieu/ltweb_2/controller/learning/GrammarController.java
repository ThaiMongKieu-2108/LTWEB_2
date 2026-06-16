package com.thaimongkieu.ltweb_2.controller.learning;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/grammars")
@Tag(name = "4. Quản lý Cấu trúc Ngữ pháp", description = "API quản trị kho ngữ pháp và các giải thích cấu trúc công thức liên kết")
public class GrammarController {

    @GetMapping
    @Operation(summary = "Lấy danh sách cấu trúc ngữ pháp")
    public ResponseEntity<?> getAllGrammars() {
        return ResponseEntity.ok("Danh sách cấu trúc ngữ pháp");
    }

    @PostMapping
    @Operation(summary = "Biên soạn cấu trúc ngữ pháp mới")
    public ResponseEntity<?> createGrammar() {
        return ResponseEntity.status(201).body("Tạo cấu trúc ngữ pháp thành công");
    }

    @PutMapping("/{id}")
    @Operation(summary = "Chỉnh sửa bài học ngữ pháp")
    public ResponseEntity<?> updateGrammar(@PathVariable Long id) {
        return ResponseEntity.ok("Cập nhật ngữ pháp ID: " + id);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Xóa mẫu ngữ pháp")
    public ResponseEntity<?> deleteGrammar(@PathVariable Long id) {
        return ResponseEntity.ok("Xóa ngữ pháp thành công");
    }
}