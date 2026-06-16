package com.thaimongkieu.ltweb_2.controller;

import com.thaimongkieu.ltweb_2.entity.User;
import com.thaimongkieu.ltweb_2.service.AdminUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import java.util.List;

@Controller
@RequestMapping("/admin/users")
@RequiredArgsConstructor
public class AdminUserViewController {

    private final AdminUserService adminUserService;

// Mapped to /admin/users/manage to avoid clashing with the dashboard tab at /admin/users
@GetMapping("/manage")
public String viewUserManagementPage(Model model, @RequestParam(defaultValue = "users") String view) {
    // 1. Lấy danh sách người dùng thật từ DB Laragon thông qua Service
    List<User> userList = adminUserService.getAllUsers();

    // 2. Nạp danh sách này vào Model với key là "users" để đẩy sang file HTML
    model.addAttribute("users", userList);

    // 3. BỔ SUNG: Đẩy biến view hiện tại sang Thymeleaf để xử lý hiển thị bảng động
    // và active menu
    model.addAttribute("currentView", view);

    // 4. Trả về tên của file HTML giao diện (nằm trong src/main/resources/templates/admin/users/management.html)
    return "admin/users/management";
}
}