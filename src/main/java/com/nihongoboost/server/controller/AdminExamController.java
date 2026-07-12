package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.MockExams;
import com.nihongoboost.server.repository.MockExamsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/exams")
@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {
        RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE, RequestMethod.OPTIONS
})
public class AdminExamController {

    @Autowired
    private MockExamsRepository mockExamsRepository;

    @GetMapping
    public List<MockExams> getAll() {
        return mockExamsRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<MockExams> create(@RequestBody MockExams exam) {
        return ResponseEntity.ok(mockExamsRepository.save(exam));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MockExams> update(@PathVariable Long id, @RequestBody MockExams updated) {
        return mockExamsRepository.findById(id)
                .map(exam -> {
                    exam.setName(updated.getName());
                    exam.setDuration(updated.getDuration());
                    exam.setLevelId(updated.getLevelId());
                    return ResponseEntity.ok(mockExamsRepository.save(exam));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (mockExamsRepository.existsById(id)) {
            mockExamsRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}