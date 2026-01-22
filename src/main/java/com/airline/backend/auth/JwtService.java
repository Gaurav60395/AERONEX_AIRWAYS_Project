package com.airline.backend.auth;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import java.util.Base64;

import java.util.Date;

@Service
public class JwtService {

    private static final String SECRET_KEY = Base64.getEncoder()
            .encodeToString("my-super-secret-key-for-jwt-which-is-long".getBytes());
    private static final long EXPIRATION_TIME = 1000 * 60 * 60; // 1 hour


    private Key getSigningKey() {
        byte[] keyBytes = Base64.getDecoder().decode(SECRET_KEY);
        return Keys.hmacShaKeyFor(keyBytes);
    }



    // 🔹 1. Generate JWT (used during login)



    public String generateToken(Long userId, String email, String role) {

        return Jwts.builder()
                .setSubject(userId.toString())
                .claim("email", email)
                .claim("role", role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }
    // 🔹 2. Validate JWT (used by JwtAuthenticationFilter)
    public Claims validateToken(String token) {

        try {
            return Jwts.parserBuilder()
                    .setSigningKey(getSigningKey())
                    .build()

                    .parseClaimsJws(token)
                    .getBody();
        } catch (JwtException e) {
            throw new RuntimeException("Invalid or expired JWT token");
        }
    }
}
