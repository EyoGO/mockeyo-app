package com.eyo.mockeyo.service;

import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.model.FieldType;
import com.eyo.mockeyo.service.generator.FieldGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class RecordGenerator {

    private final Map<FieldType, FieldGenerator> generators;

    public List<PreparedField> prepare(List<FieldDefinitionDTO> fields) {
        return fields.stream()
                .map(f -> new PreparedField(f.name(), generators.get(f.type()).prepare(f)))
                .toList();
    }

    public Map<String, Object> generate(List<PreparedField> preparedFields) {
        Map<String, Object> record = new LinkedHashMap<>();
        for (PreparedField pf : preparedFields) {
            record.put(pf.name(), pf.supplier().get());
        }
        return record;
    }
}
