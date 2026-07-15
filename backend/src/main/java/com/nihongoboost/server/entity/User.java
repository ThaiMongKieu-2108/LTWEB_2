package com.nihongoboost.server.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "Users")
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "UserID")
    private Long userID;

    @Column(name = "FullName", nullable = false, length = 100)
    private String fullName;

    @Column(name = "Email", nullable = false, unique = true, length = 150)
    private String email;

    @Column(name = "PasswordHash", nullable = false, length = 255)
    private String passwordHash;

    @Transient
    private String password;

    @Transient
    private String token;

    @Column(name = "Avatar", length = 255)
    private String avatar;

    @Column(name = "RoleID", nullable = false)
    private Integer roleID;

    @Column(name = "Status", nullable = false, length = 20)
    private String status;

    @Column(name = "CreatedAt", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        // Chuẩn hóa trạng thái thành chữ in hoa trước khi lưu xuống DB
        if (status == null || status.isBlank()) {
            status = "PENDING";
        } else {
            status = status.toUpperCase();
        }
    }

    @PreUpdate
    public void preUpdate() {
        if (status != null) {
            status = status.toUpperCase();
        }
    }
}