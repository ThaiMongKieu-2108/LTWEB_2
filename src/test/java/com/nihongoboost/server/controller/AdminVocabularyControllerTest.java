package com.nihongoboost.server.controller;

import com.nihongoboost.server.entity.Vocabulary;
import com.nihongoboost.server.repository.VocabularyRepository;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class AdminVocabularyControllerTest {

    @Test
    void shouldReturnVocabulariesFromApi() {
        AdminVocabularyController controller = new AdminVocabularyController();
        VocabularyRepository repository = Mockito.mock(VocabularyRepository.class);
        ReflectionTestUtils.setField(controller, "vocabularyRepository", repository);

        Vocabulary vocabulary = new Vocabulary();
        vocabulary.setVocabularyID(1L);
        vocabulary.setWord("食べる");
        vocabulary.setReading("たべる");
        vocabulary.setMeaning("eat");
        vocabulary.setExample("ご飯を食べます");
        vocabulary.setJlptLevelID(5);
        vocabulary.setTopicID(1);

        when(repository.findAll()).thenReturn(List.of(vocabulary));

        List<Vocabulary> result = controller.getAllVocabularies();

        assertNotNull(result);
        assertEquals("食べる", result.get(0).getWord());
    }

    @Test
    void shouldCreateVocabulary() {
        AdminVocabularyController controller = new AdminVocabularyController();
        VocabularyRepository repository = Mockito.mock(VocabularyRepository.class);
        ReflectionTestUtils.setField(controller, "vocabularyRepository", repository);

        Vocabulary request = new Vocabulary();
        request.setWord("行く");
        request.setReading("いく");
        request.setMeaning("go");
        request.setExample("学校に行きます");
        request.setJlptLevelID(4);
        request.setTopicID(2);

        Vocabulary saved = new Vocabulary();
        saved.setVocabularyID(2L);
        saved.setWord("行く");
        saved.setReading("いく");
        saved.setMeaning("go");
        saved.setExample("学校に行きます");
        saved.setJlptLevelID(4);
        saved.setTopicID(2);

        when(repository.save(any(Vocabulary.class))).thenReturn(saved);

        ResponseEntity<?> response = controller.createVocabulary(request);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals("行く", ((Vocabulary) response.getBody()).getWord());
    }
}
