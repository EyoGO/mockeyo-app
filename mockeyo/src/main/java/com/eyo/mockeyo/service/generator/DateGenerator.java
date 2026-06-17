package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.DateOptions;
import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.time.ZoneOffset;
import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class DateGenerator implements FieldGenerator {

    private final Faker faker;
    private final ObjectMapper objectMapper;

    @Override
    public FieldType type() { return FieldType.DATE; }

    @Override
    public Supplier<Object> prepare(FieldDefinitionDTO fieldDefinition) {
        DateOptions opts = objectMapper.convertValue(fieldDefinition.options(), DateOptions.class);
        var from = opts.getFrom().toInstant(ZoneOffset.UTC);
        var to   = opts.getTo().toInstant(ZoneOffset.UTC);
        var fmt  = opts.getFormat();
        return () -> faker.timeAndDate().between(from, to, fmt);
    }
}
