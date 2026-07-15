package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.SpacedRepetition;
import com.nihongoboost.server.entity.Vocabulary;
import com.nihongoboost.server.entity.Kanji;
import com.nihongoboost.server.entity.Grammar;
import com.nihongoboost.server.repository.SpacedRepetitionRepository;
import com.nihongoboost.server.repository.VocabularyRepository;
import com.nihongoboost.server.repository.KanjiRepository;
import com.nihongoboost.server.repository.GrammarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/srs")
@CrossOrigin(origins = "*")
public class SpacedRepetitionController {

    @Autowired
    private SpacedRepetitionRepository srsRepository;

    @Autowired
    private VocabularyRepository vocabularyRepository;

    @Autowired
    private KanjiRepository kanjiRepository;

    @Autowired
    private GrammarRepository grammarRepository;

    // Get statistics for the dashboard
    @GetMapping("/stats")
    public ResponseEntity<?> getStats(@RequestParam Long userID) {
        List<SpacedRepetition> allSrs = srsRepository.findByUserID(userID);
        LocalDateTime now = LocalDateTime.now();

        Map<String, Map<String, Integer>> stats = new HashMap<>();
        stats.put("VOCABULARY", createEmptyStatMap());
        stats.put("KANJI", createEmptyStatMap());
        stats.put("GRAMMAR", createEmptyStatMap());

        for (SpacedRepetition srs : allSrs) {
            String type = srs.getItemType().toUpperCase();
            if (!stats.containsKey(type)) continue;

            Map<String, Integer> typeStats = stats.get(type);
            typeStats.put("total", typeStats.get("total") + 1);

            if (srs.getNextReviewDate().isBefore(now) || srs.getNextReviewDate().isEqual(now)) {
                typeStats.put("due", typeStats.get("due") + 1);
            }

            if (srs.getIntervalDays() >= 21) {
                typeStats.put("mastered", typeStats.get("mastered") + 1);
            } else {
                typeStats.put("learning", typeStats.get("learning") + 1);
            }
        }

        return ResponseEntity.ok(stats);
    }

    private Map<String, Integer> createEmptyStatMap() {
        Map<String, Integer> map = new HashMap<>();
        map.put("total", 0);
        map.put("due", 0);
        map.put("learning", 0);
        map.put("mastered", 0);
        return map;
    }

    // Get due items with full details
    @GetMapping("/due")
    public ResponseEntity<?> getDueItems(@RequestParam Long userID, @RequestParam String itemType) {
        LocalDateTime now = LocalDateTime.now();
        List<SpacedRepetition> dueRecords = srsRepository.findByUserIDAndItemTypeAndNextReviewDateBefore(userID, itemType.toUpperCase(), now);
        
        List<Map<String, Object>> responseList = new ArrayList<>();

        for (SpacedRepetition srs : dueRecords) {
            Map<String, Object> itemMap = new HashMap<>();
            itemMap.put("srsID", srs.getSrsID());
            itemMap.put("userID", srs.getUserID());
            itemMap.put("itemType", srs.getItemType());
            itemMap.put("itemID", srs.getItemID());
            itemMap.put("repetitions", srs.getRepetitions());
            itemMap.put("easeFactor", srs.getEaseFactor());
            itemMap.put("intervalDays", srs.getIntervalDays());
            itemMap.put("nextReviewDate", srs.getNextReviewDate());
            itemMap.put("lastReviewed", srs.getLastReviewed());

            // Fetch details depending on type
            if ("VOCABULARY".equals(srs.getItemType())) {
                Optional<Vocabulary> vocab = vocabularyRepository.findById(srs.getItemID());
                if (vocab.isPresent()) {
                    itemMap.put("details", vocab.get());
                    responseList.add(itemMap);
                }
            } else if ("KANJI".equals(srs.getItemType())) {
                Optional<Kanji> kanji = kanjiRepository.findById(srs.getItemID());
                if (kanji.isPresent()) {
                    itemMap.put("details", kanji.get());
                    responseList.add(itemMap);
                }
            } else if ("GRAMMAR".equals(srs.getItemType())) {
                Optional<Grammar> grammar = grammarRepository.findById(srs.getItemID());
                if (grammar.isPresent()) {
                    itemMap.put("details", grammar.get());
                    responseList.add(itemMap);
                }
            }
        }

        return ResponseEntity.ok(responseList);
    }

    // Add an item to SRS
    @PostMapping("/add")
    public ResponseEntity<?> addToSrs(@RequestBody Map<String, Object> body) {
        try {
            Long userID = Long.valueOf(body.get("userID").toString());
            String itemType = body.get("itemType").toString().toUpperCase();
            Long itemID = Long.valueOf(body.get("itemID").toString());

            // Check if already exists
            Optional<SpacedRepetition> existing = srsRepository.findByUserIDAndItemTypeAndItemID(userID, itemType, itemID);
            if (existing.isPresent()) {
                return ResponseEntity.ok(existing.get());
            }

            // Verify item exists in database
            boolean itemExists = false;
            if ("VOCABULARY".equals(itemType)) {
                itemExists = vocabularyRepository.existsById(itemID);
            } else if ("KANJI".equals(itemType)) {
                itemExists = kanjiRepository.existsById(itemID);
            } else if ("GRAMMAR".equals(itemType)) {
                itemExists = grammarRepository.existsById(itemID);
            }

            if (!itemExists) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Mục tiêu không tồn tại trong hệ thống."));
            }

            SpacedRepetition srs = new SpacedRepetition();
            srs.setUserID(userID);
            srs.setItemType(itemType);
            srs.setItemID(itemID);
            srs.setRepetitions(0);
            srs.setEaseFactor(2.5);
            srs.setIntervalDays(0);
            srs.setNextReviewDate(LocalDateTime.now().minusSeconds(1)); // Guaranteed due immediately

            SpacedRepetition saved = srsRepository.save(srs);
            return ResponseEntity.status(HttpStatus.CREATED).body(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Dữ liệu không hợp lệ: " + e.getMessage()));
        }
    }

    // Get user's SRS states for current JLPT level to map on listing pages
    @GetMapping("/user-srs")
    public ResponseEntity<?> getUserSrs(@RequestParam Long userID) {
        List<SpacedRepetition> allSrs = srsRepository.findByUserID(userID);
        Map<String, Map<Long, SpacedRepetition>> mapped = new HashMap<>();
        mapped.put("VOCABULARY", new HashMap<>());
        mapped.put("KANJI", new HashMap<>());
        mapped.put("GRAMMAR", new HashMap<>());

        for (SpacedRepetition srs : allSrs) {
            String type = srs.getItemType().toUpperCase();
            if (mapped.containsKey(type)) {
                mapped.get(type).put(srs.getItemID(), srs);
            }
        }
        return ResponseEntity.ok(mapped);
    }

    // Review an item using SM-2 algorithm
    @PostMapping("/review")
    public ResponseEntity<?> reviewItem(@RequestBody Map<String, Object> body) {
        try {
            Long srsID = Long.valueOf(body.get("srsID").toString());
            Integer rating = Integer.valueOf(body.get("rating").toString()); // 1 = Again, 3 = Hard, 4 = Good, 5 = Easy

            Optional<SpacedRepetition> srsOpt = srsRepository.findById(srsID);
            if (srsOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Không tìm thấy thẻ SRS tương ứng."));
            }

            SpacedRepetition srs = srsOpt.get();
            int reps = srs.getRepetitions();
            double ef = srs.getEaseFactor();
            int interval = srs.getIntervalDays();

            if (rating < 3) {
                // Wrong / Forget
                reps = 0;
                interval = 1;
                // If rating < 3, next review is scheduled in 5 minutes for immediate practice in current session
                srs.setNextReviewDate(LocalDateTime.now().plusMinutes(5));
            } else {
                // Correct / Remembered
                if (reps == 0) {
                    interval = 1;
                } else if (reps == 1) {
                    interval = 6;
                } else {
                    interval = (int) Math.round(interval * ef);
                }
                reps++;
                srs.setNextReviewDate(LocalDateTime.now().plusDays(interval));

                // Adjust ease factor only on successful recall
                ef = ef + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
                if (ef < 1.3) {
                    ef = 1.3;
                }
            }

            srs.setRepetitions(reps);
            srs.setEaseFactor(ef);
            srs.setIntervalDays(interval);
            srs.setLastReviewed(LocalDateTime.now());

            SpacedRepetition saved = srsRepository.save(srs);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Xử lý ôn tập thất bại: " + e.getMessage()));
        }
    }
}
