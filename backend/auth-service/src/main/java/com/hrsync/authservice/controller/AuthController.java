package com.hrsync.authservice.controller;

import com.hrsync.authservice.dto.AuthRequest;
import com.hrsync.authservice.model.User;
import com.hrsync.authservice.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService service;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public String addNewUser(@RequestBody User user) {
        try {
            return service.saveUser(user);
        } catch (Exception e) {
            e.printStackTrace(); // Print to console (if visible)
            throw new RuntimeException("Registration Failed: " + e.getMessage());
        }
    }

    @PostMapping("/token")
    public java.util.Map<String, String> getToken(@RequestBody AuthRequest authRequest) {
        Authentication authenticate = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authRequest.getUsername(), authRequest.getPassword()));
        if (authenticate.isAuthenticated()) {
            String token = service.generateToken(authRequest.getUsername());
            java.util.Map<String, String> response = new java.util.HashMap<>();
            response.put("token", token);
            return response;
        } else {
             throw new RuntimeException("invalid access");
        }
    }

    @PostMapping("/login")
    public java.util.Map<String, String> login(@RequestBody AuthRequest authRequest) {
        return getToken(authRequest);
    }

    @GetMapping("/validate")
    public String validateToken(@RequestParam("token") String token) {
        service.validateToken(token);
        return "Token is valid";
    }
}
