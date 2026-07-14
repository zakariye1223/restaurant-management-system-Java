package com.restaurant.management.config;

import com.restaurant.management.entity.Role;
import com.restaurant.management.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;

    public DataSeeder(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public void run(String... args) {
        // Marka app-ku markii ugu horeysa startup gareeyo, samee ROLE_ADMIN iyo ROLE_USER
        // haddii aysan horey u jirin (si registration/login ay u shaqeeyaan isla markiiba)
        if (roleRepository.findByName("ROLE_ADMIN").isEmpty()) {
            roleRepository.save(new Role("ROLE_ADMIN"));
        }
        if (roleRepository.findByName("ROLE_USER").isEmpty()) {
            roleRepository.save(new Role("ROLE_USER"));
        }
    }
}
