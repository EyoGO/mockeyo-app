package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.springframework.stereotype.Component;

import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class PasswordGenerator implements FieldGenerator {

    private final Faker faker;

    @Override
    public FieldType type() { return FieldType.PASSWORD; }

    @Override
    public Supplier<Object> prepare(FieldDefinitionDTO ignored) { return () -> faker.credentials().password(); }
}
