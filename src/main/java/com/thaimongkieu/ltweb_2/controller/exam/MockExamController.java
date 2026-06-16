package com.thaimongkieu.ltweb_2.controller.exam;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/exams")
@Tag(name = "6. Quản lý Đề thi thử JLPT", description = "API quản trị ngân hàng đề thi thử tổng hợp áp lực thời gian")
public class MockExamController {

    @GetMapping
    @Operation(summary = "Lấy toàn bộ danh sách đề thi thử")
    public ResponseEntity<?> getAllExams() {
        return ResponseEntity.ok("Danh sách đề thi thử JLPT");
    }

    @PostMapping
    @Operation(summary = "Khởi tạo một cấu trúc mã đề thi mới")
    public ResponseEntity<?> createExam() {
        return ResponseEntity.status(201).body("Khởi tạo đề thi thành công");
    }

    @PostMapping("/{examId}/questions")
    @Operation(summary = "Nạp thêm câu hỏi trắc nghiệm vào đề thi hiện tại")
    public ResponseEntity<?> addQuestionToExam(@PathVariable Long examId) {
        return ResponseEntity.status(201).body("Thêm câu hỏi vào đề thi ID: " + examId);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Hủy bỏ đề thi thử")
    public ResponseEntity<?> deleteExam(@PathVariable Long id) {
        return ResponseEntity.ok("Xóa đề thi thành công");
    }
}