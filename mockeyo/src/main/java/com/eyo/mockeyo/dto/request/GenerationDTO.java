package com.eyo.mockeyo.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

import java.util.List;

public record GenerationDTO(
        @Min(value = 1, message = "count must be at least 1")
        @Max(value = 1_000_000, message = "count must not exceed 1 000 000")
        int count,

        @NotEmpty(message = "fields must not be empty")
        @Size(max = 100, message = "fields must not exceed 100")
        @Valid
        List<FieldDefinitionDTO> fields
) {}
