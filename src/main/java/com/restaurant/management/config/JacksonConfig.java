package com.restaurant.management.config;

import com.fasterxml.jackson.datatype.hibernate6.Hibernate6Module;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
//public class JacksonConfig {
@Configuration
public class JacksonConfig {

        @Bean
        public Hibernate6Module hibernate6Module() {
            Hibernate6Module module = new Hibernate6Module();
            return module;
        }
    }

