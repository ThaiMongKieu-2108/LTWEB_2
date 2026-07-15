package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.Book;
import com.nihongoboost.server.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/books")
@CrossOrigin(origins = "*")
public class AdminBookController {

    @Autowired
    private BookRepository bookRepository;

    @GetMapping
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadFile(@RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Vui lòng chọn file để tải lên."));
        }
        try {
            // Ensure uploads directory exists
            java.io.File uploadDir = new java.io.File("uploads");
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            // Generate clean filename
            String originalFilename = file.getOriginalFilename();
            String cleanFilename = System.currentTimeMillis() + "_" + (originalFilename != null ? originalFilename.replaceAll("[^a-zA-Z0-9\\.\\-_]", "_") : "file.pdf");
            java.nio.file.Path targetPath = java.nio.file.Paths.get("uploads").resolve(cleanFilename);

            // Copy file to target path
            java.nio.file.Files.copy(file.getInputStream(), targetPath, java.nio.file.StandardCopyOption.REPLACE_EXISTING);

            // Return file URL
            String fileUrl = "http://localhost:8080/uploads/" + cleanFilename;
            return ResponseEntity.ok(java.util.Map.of("fileUrl", fileUrl));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(java.util.Map.of("message", "Lỗi tải file: " + e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<?> createBook(@RequestBody Book book) {
        if (book.getJlptLevelID() == null || book.getJlptLevelID() < 1 || book.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (book.getTitle() == null || book.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Tiêu đề sách không được để trống."));
        }
        if (book.getFileUrl() == null || book.getFileUrl().isBlank()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Đường dẫn file sách không được để trống."));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(bookRepository.save(book));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateBook(@PathVariable Long id, @RequestBody Book book) {
        if (!bookRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        if (book.getJlptLevelID() == null || book.getJlptLevelID() < 1 || book.getJlptLevelID() > 5) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Cấp độ JLPT phải từ 1 đến 5."));
        }
        if (book.getTitle() == null || book.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Tiêu đề sách không được để trống."));
        }
        if (book.getFileUrl() == null || book.getFileUrl().isBlank()) {
            return ResponseEntity.badRequest().body(java.util.Map.of("message", "Đường dẫn file sách không được để trống."));
        }
        book.setBookID(id);
        return ResponseEntity.ok(bookRepository.save(book));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        if (!bookRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        bookRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
