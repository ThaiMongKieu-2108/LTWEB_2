package com.thaimongkieu.ltweb_2;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/hello")
    public String sayHello() {
        return "Xin chào! Spring Boot đã chạy thành công trên VS Code!";
    }
}