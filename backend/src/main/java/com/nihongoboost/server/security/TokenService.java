package com.nihongoboost.server.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;

@Component
public class TokenService {

    @Value("${app.security.token-secret}")
    private String secret;

    private static final long EXPIRY_MILLIS = 7L * 24 * 60 * 60 * 1000;

    public String generateToken(Long userId) {
        long expiresAt = Instant.now().toEpochMilli() + EXPIRY_MILLIS;
        String payload = userId + "." + expiresAt;
        String encodedPayload = Base64.getUrlEncoder().withoutPadding().encodeToString(payload.getBytes(StandardCharsets.UTF_8));
        return encodedPayload + "." + sign(payload);
    }

    public Long verifyToken(String token) {
        if (token == null || token.isBlank()) {
            return null;
        }
        String[] parts = token.split("\\.", 2);
        if (parts.length != 2) {
            return null;
        }

        String payload;
        try {
            payload = new String(Base64.getUrlDecoder().decode(parts[0]), StandardCharsets.UTF_8);
        } catch (IllegalArgumentException e) {
            return null;
        }

        if (!sign(payload).equals(parts[1])) {
            return null;
        }

        String[] payloadParts = payload.split("\\.", 2);
        if (payloadParts.length != 2) {
            return null;
        }
        try {
            long expiresAt = Long.parseLong(payloadParts[1]);
            if (Instant.now().toEpochMilli() > expiresAt) {
                return null;
            }
            return Long.parseLong(payloadParts[0]);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private String sign(String payload) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] hash = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(hash);
        } catch (Exception e) {
            throw new IllegalStateException("Không thể tạo chữ ký token", e);
        }
    }
}
