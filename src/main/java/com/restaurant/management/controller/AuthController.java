package com.restaurant.management.controller;

import com.restaurant.management.dto.JwtResponse;
import com.restaurant.management.dto.LoginRequest;
import com.restaurant.management.dto.MessageResponse;
import com.restaurant.management.dto.RegisterRequest;
import com.restaurant.management.entity.User;
import com.restaurant.management.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        User user = authService.register(request);
        return ResponseEntity.ok(new MessageResponse("User '" + user.getUsername() + "' si guul leh ayaa loo diiwaan geliyay!"));
    }

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> login(@Valid @RequestBody LoginRequest request) {
        JwtResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }
}
