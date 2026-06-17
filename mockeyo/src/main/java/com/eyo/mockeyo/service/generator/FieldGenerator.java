package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;

import java.util.function.Supplier;

public interface FieldGenerator {
    FieldType type();
    Supplier<Object> prepare(FieldDefinitionDTO fieldDefinition);
}
