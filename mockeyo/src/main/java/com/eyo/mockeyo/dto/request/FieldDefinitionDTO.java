package com.eyo.mockeyo.dto.request;

import com.eyo.mockeyo.model.FieldType;
import com.eyo.mockeyo.validation.ValidFieldOptions;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.Map;

@ValidFieldOptions
public record FieldDefinitionDTO(
        @NotBlank(message = "field name must not be blank")
        String name,

        @NotNull(message = "field type must not be null")
        FieldType type,

        Map<String, Object> options
) {}
