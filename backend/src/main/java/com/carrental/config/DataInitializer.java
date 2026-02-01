package com.carrental.config;

import com.carrental.entity.User;
import com.carrental.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;

import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;


    @Override
    public void run(String... args) throws Exception {
        if (!userRepository.existsByEmail("admin@carrental.com")) {
            User admin = new User();
            admin.setEmail("admin@carrental.com");
            admin.setPassword("admin");
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setRole(User.Role.ADMIN);
            
            userRepository.save(admin);
            System.out.println("Admin user created: admin@carrental.com / admin");
        }
    }
}
