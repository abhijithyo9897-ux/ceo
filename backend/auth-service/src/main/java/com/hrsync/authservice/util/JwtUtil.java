package com.hrsync.authservice.util;

import org.springframework.stereotype.Component;

@Component
public class JwtUtil {
    public String generateToken(String username) { return "mock-token"; }
    public boolean isTokenValid(String token, String username) { return true; }
}
