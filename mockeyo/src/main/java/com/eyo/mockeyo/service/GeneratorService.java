package com.eyo.mockeyo.service;

import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import com.eyo.mockeyo.dto.request.GenerationDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.io.BufferedWriter;
import java.io.IOException;
import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.StringJoiner;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GeneratorService {

    private final RecordGenerator recordGenerator;
    private final ObjectMapper objectMapper;

    public List<Map<String, Object>> preview(GenerationDTO dto) {
        List<PreparedField> preparedFields = recordGenerator.prepare(dto.fields());
        List<Map<String, Object>> result = new ArrayList<>(dto.count());
        for (int i = 0; i < dto.count(); i++) {
            result.add(recordGenerator.generate(preparedFields));
        }
        return result;
    }

    public void streamCsv(GenerationDTO dto, OutputStream outputStream) throws IOException {
        List<PreparedField> preparedFields = recordGenerator.prepare(dto.fields());
        Writer writer = new BufferedWriter(new OutputStreamWriter(outputStream, StandardCharsets.UTF_8));

        writer.write(dto.fields().stream().map(FieldDefinitionDTO::name).collect(Collectors.joining(",")));
        writer.write("\n");
        writer.flush();

        for (int i = 0; i < dto.count(); i++) {
            Map<String, Object> record = recordGenerator.generate(preparedFields);
            StringJoiner row = new StringJoiner(",");
            preparedFields.forEach(pf -> row.add(escapeCsv(String.valueOf(record.get(pf.name())))));
            writer.write(row.toString());
            writer.write("\n");
            writer.flush();
        }
    }

    public void streamJson(GenerationDTO dto, OutputStream outputStream) throws IOException {
        List<PreparedField> preparedFields = recordGenerator.prepare(dto.fields());
        Writer writer = new BufferedWriter(new OutputStreamWriter(outputStream, StandardCharsets.UTF_8));

        writer.write("[\n");
        for (int i = 0; i < dto.count(); i++) {
            Map<String, Object> record = recordGenerator.generate(preparedFields);
            writer.write("  " + objectMapper.writeValueAsString(record));
            writer.write(i < dto.count() - 1 ? ",\n" : "\n");
            writer.flush();
        }
        writer.write("]");
        writer.flush();
    }

    private String escapeCsv(String value) {
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }
}
