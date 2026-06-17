package com.eyo.mockeyo.config;

import com.eyo.mockeyo.model.FieldType;
import com.eyo.mockeyo.service.generator.FieldGenerator;
import net.datafaker.Faker;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Configuration
public class GeneratorConfig {

    @Bean
    public Faker faker() {
        return new Faker();
//        return new Faker(Locale.ENGLISH);
    }

    @Bean
    public Map<FieldType, FieldGenerator> generators(List<FieldGenerator> allGenerators) {
        return allGenerators.stream()
                .collect(Collectors.toMap(FieldGenerator::type, Function.identity()));
    }
}