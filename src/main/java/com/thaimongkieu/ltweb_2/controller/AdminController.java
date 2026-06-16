package com.thaimongkieu.ltweb_2.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AdminController {

    @GetMapping("/admin/dashboard")
public String dashboard(Model model) {
    model.addAttribute("currentView", "users");
    return "admin/dashboard";
}

@GetMapping("/admin/users")
public String users(Model model) {
    model.addAttribute("currentView", "users");
    return "admin/dashboard";
}

@GetMapping("/admin/vocabularies")
public String vocabularies(Model model) {
    model.addAttribute("currentView", "vocabularies");
    return "admin/dashboard";
}

@GetMapping("/admin/kanjis")
public String kanjis(Model model) {
    model.addAttribute("currentView", "kanjis");
    return "admin/dashboard";
}

@GetMapping("/admin/grammars")
public String grammars(Model model) {
    model.addAttribute("currentView", "grammars");
    return "admin/dashboard";
}
}