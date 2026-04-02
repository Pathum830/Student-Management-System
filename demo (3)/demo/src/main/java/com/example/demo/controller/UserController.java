package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.service.UserService;
import com.example.demo.service.JwtService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:3000") // 🔥 React connect
@RestController
@RequestMapping("/auth")
public class UserController {

    @Autowired
    private UserService service;

    @Autowired
    private JwtService jwtService;

    // 🟢 REGISTER
    @PostMapping("/register")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    // 🟢 LOGIN + JWT TOKEN
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        User dbUser = service.login(user.getUsername(), user.getPassword());

        if (dbUser != null) {
            // 🔥 generate token
            return jwtService.generateToken(dbUser.getUsername());
        } else {
            return "Invalid Username or Password ❌";
        }
    }
}