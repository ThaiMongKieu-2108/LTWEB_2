package com.nihongoboost.server.security;

import com.nihongoboost.server.entity.User;
import com.nihongoboost.server.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.Optional;

@Component
public class AuthInterceptor implements HandlerInterceptor {

    @Autowired
    private TokenService tokenService;

    @Autowired
    private UserRepository userRepository;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }

        String authHeader = request.getHeader("Authorization");
        String token = (authHeader != null && authHeader.startsWith("Bearer "))
                ? authHeader.substring(7)
                : null;

        Long userId = tokenService.verifyToken(token);
        if (userId == null) {
            return reject(response, HttpServletResponse.SC_UNAUTHORIZED, "Vui lòng đăng nhập để tiếp tục.");
        }

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty() || "INACTIVE".equalsIgnoreCase(userOpt.get().getStatus())) {
            return reject(response, HttpServletResponse.SC_UNAUTHORIZED, "Phiên đăng nhập không hợp lệ.");
        }

        Integer roleID = userOpt.get().getRoleID();
        boolean isReadOnly = "GET".equalsIgnoreCase(request.getMethod()) || "HEAD".equalsIgnoreCase(request.getMethod());
        boolean isUserManagement = request.getRequestURI().contains("/api/admin/users");

        if (isUserManagement) {
            // Quản lý User (bao gồm cả xem danh sách và đổi quyền) chỉ dành riêng cho Admin.
            if (roleID == null || roleID != 1) {
                return reject(response, HttpServletResponse.SC_FORBIDDEN, "Chỉ Quản trị viên mới được quản lý người dùng.");
            }
        } else if (!isReadOnly) {
            if (roleID == null || (roleID != 1 && roleID != 2)) {
                return reject(response, HttpServletResponse.SC_FORBIDDEN, "Bạn không có quyền thực hiện thao tác này.");
            }
        }

        return true;
    }

    private boolean reject(HttpServletResponse response, int status, String message) throws Exception {
        response.setStatus(status);
        response.setContentType("application/json;charset=UTF-8");
        String escaped = message.replace("\\", "\\\\").replace("\"", "\\\"");
        response.getWriter().write("{\"message\":\"" + escaped + "\"}");
        return false;
    }
}
