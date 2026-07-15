package com.nihongoboost.server.config;

import com.nihongoboost.server.entity.Book;
import com.nihongoboost.server.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private BookRepository bookRepository;

    @Override
    public void run(String... args) throws Exception {
        if (bookRepository.count() == 0) {
            Book book1 = new Book();
            book1.setTitle("Minna no Nihongo I - Sách sơ cấp");
            book1.setDescription("Giáo trình tiếng Nhật sơ cấp bản tiếng Việt dành cho người mới bắt đầu học JLPT N5.");
            book1.setFileUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
            book1.setCoverUrl("https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80");
            book1.setJlptLevelID(5);

            Book book2 = new Book();
            book2.setTitle("Shinkanzen Master N3 - Đọc hiểu");
            book2.setDescription("Giáo trình luyện thi JLPT N3 chuyên sâu về phần Đọc hiểu (Dokkai) cực kỳ chi tiết.");
            book2.setFileUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
            book2.setCoverUrl("https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80");
            book2.setJlptLevelID(3);

            Book book3 = new Book();
            book3.setTitle("Soumatome N2 - Ngữ pháp");
            book3.setDescription("Giáo trình ôn thi JLPT N2 ngữ pháp trong vòng 8 tuần, thích hợp cho việc tự học.");
            book3.setFileUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
            book3.setCoverUrl("https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80");
            book3.setJlptLevelID(2);

            bookRepository.saveAll(Arrays.asList(book1, book2, book3));
            System.out.println(">> DatabaseSeeder: Seeded sample Books successfully!");
        }
    }
}
