package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import org.springframework.stereotype.Component;

import java.util.UUID;
import java.util.function.Supplier;

@Component
public class UuidGenerator implements FieldGenerator {

    @Override
    public FieldType type() { return FieldType.UUID; }

    @Override
    public Supplier<Object> prepare(FieldDefinitionDTO ignored) { return UUID::randomUUID; }
}
