package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.ListOptions;
import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class ListGenerator implements FieldGenerator {

    private final Faker faker;
    private final ObjectMapper objectMapper;

    @Override
    public FieldType type() { return FieldType.LIST; }

    @Override
    public Supplier<Object> prepare(FieldDefinitionDTO fieldDefinition) {
        ListOptions opts = objectMapper.convertValue(fieldDefinition.options(), ListOptions.class);
        List<String> values = opts.getValues();
        return () -> values.get(faker.random().nextInt(values.size()));
    }
}
