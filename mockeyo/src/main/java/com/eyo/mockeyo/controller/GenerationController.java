package com.eyo.mockeyo.controller;

import com.eyo.mockeyo.dto.request.GenerationDTO;
import com.eyo.mockeyo.service.GeneratorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.mvc.method.annotation.StreamingResponseBody;

import java.util.List;
import java.util.Map;

@Controller
@RequestMapping("/generate")
@RequiredArgsConstructor
public class GenerationController {

    private static final int PREVIEW_LIMIT = 20;

    private final GeneratorService generatorService;

    @PostMapping("/preview")
    public ResponseEntity<List<Map<String, Object>>> preview(@RequestBody @Valid GenerationDTO dto) {
        GenerationDTO previewDto = new GenerationDTO(Math.min(dto.count(), PREVIEW_LIMIT), dto.fields());
        return ResponseEntity.ok(generatorService.preview(previewDto));
    }

    @PostMapping("/download/csv")
    public ResponseEntity<StreamingResponseBody> downloadCsv(@RequestBody @Valid GenerationDTO dto) {
        StreamingResponseBody body = out -> generatorService.streamCsv(dto, out);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"mockeyo-data.csv\"")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(body);
    }

    @PostMapping("/download/json")
    public ResponseEntity<StreamingResponseBody> downloadJson(@RequestBody @Valid GenerationDTO dto) {
        StreamingResponseBody body = out -> generatorService.streamJson(dto, out);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"mockeyo-data.json\"")
                .contentType(MediaType.APPLICATION_JSON)
                .body(body);
    }
}
