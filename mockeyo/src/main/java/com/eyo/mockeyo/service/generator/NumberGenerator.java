package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.NumberOptions;
import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class NumberGenerator implements FieldGenerator {

    private final Faker faker;
    private final ObjectMapper objectMapper;

    @Override
    public FieldType type() { return FieldType.NUMBER; }

    @Override
    public Supplier<Object> prepare(FieldDefinitionDTO fieldDefinition) {
        NumberOptions opts = objectMapper.convertValue(fieldDefinition.options(), NumberOptions.class);
        return () -> switch (opts.getSubtype()) {
            case INT    -> faker.number().numberBetween(opts.getMin().intValue(), opts.getMax().intValue());
            case LONG   -> faker.number().numberBetween(opts.getMin().longValue(), opts.getMax().longValue());
            case DOUBLE -> faker.number().numberBetween(opts.getMin().doubleValue(), opts.getMax().doubleValue());
        };
    }
}
