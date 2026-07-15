package com.nihongoboost.server.repository;

import com.nihongoboost.server.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
    List<Book> findByJlptLevelID(Integer jlptLevelID);
}
