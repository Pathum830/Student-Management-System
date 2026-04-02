package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // 🔐 REGISTER USER
    public User register(User user) {

        // password encode කරන්න
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // save to DB
        return repo.save(user);
    }

    // 🔑 LOGIN USER
    public User login(String username, String password) {

        // DB එකෙන් user එක ගන්න
        User user = repo.findByUsername(username);

        // check username + password
        if (user != null && passwordEncoder.matches(password, user.getPassword())) {
            return user;
        }

        return null;
    }
}