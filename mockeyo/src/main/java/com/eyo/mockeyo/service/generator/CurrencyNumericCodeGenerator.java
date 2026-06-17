package com.eyo.mockeyo.service.generator;

import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import lombok.RequiredArgsConstructor;
import net.datafaker.Faker;
import org.springframework.stereotype.Component;

import java.util.function.Supplier;

@Component
@RequiredArgsConstructor
public class CurrencyNumericCodeGenerator implements FieldGenerator {

    private final Faker faker;

    @Override
    public FieldType type() { return FieldType.CURRENCY_NUMERIC_CODE; }

    @Override
    public Supplier<Object> prepare(FieldDefinitionDTO ignored) { return () -> faker.money().currencyNumericCode(); }
}
