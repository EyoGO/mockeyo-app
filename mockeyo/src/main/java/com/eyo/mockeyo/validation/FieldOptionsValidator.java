package com.eyo.mockeyo.validation;

import com.eyo.mockeyo.dto.DateOptions;
import com.eyo.mockeyo.dto.ListOptions;
import com.eyo.mockeyo.dto.NumberOptions;
import com.eyo.mockeyo.dto.request.FieldDefinitionDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

@Component
public class FieldOptionsValidator implements ConstraintValidator<ValidFieldOptions, FieldDefinitionDTO> {

    private final ObjectMapper objectMapper;

    public FieldOptionsValidator(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public boolean isValid(FieldDefinitionDTO field, ConstraintValidatorContext context) {
        if (field.type() == null) return true;

        return switch (field.type()) {
            case NUMBER -> validate(field, NumberOptions.class, context, "min, max and subtype are required");
            case DATE   -> validate(field, DateOptions.class,   context, "from, to and format are required");
            case LIST   -> validate(field, ListOptions.class,   context, "at least one value is required");
            default     -> true;
        };
    }

    private boolean validate(FieldDefinitionDTO field, Class<?> optionsClass,
                             ConstraintValidatorContext context, String hint) {
        if (field.options() == null) {
            fail(context, "options are required for " + field.type() + " — " + hint);
            return false;
        }
        try {
            Object opts = objectMapper.convertValue(field.options(), optionsClass);
            if (opts instanceof NumberOptions n && (n.getMin() == null || n.getMax() == null || n.getSubtype() == null)) {
                fail(context, "options for NUMBER: " + hint);
                return false;
            }
            if (opts instanceof DateOptions d && (d.getFrom() == null || d.getTo() == null || d.getFormat() == null)) {
                fail(context, "options for DATE: " + hint);
                return false;
            }
            if (opts instanceof ListOptions l && (l.getValues() == null || l.getValues().isEmpty())) {
                fail(context, "options for LIST: " + hint);
                return false;
            }
        } catch (Exception e) {
            fail(context, "could not parse options for " + field.type() + " — " + hint);
            return false;
        }
        return true;
    }

    private void fail(ConstraintValidatorContext context, String message) {
        context.disableDefaultConstraintViolation();
        context.buildConstraintViolationWithTemplate(message)
                .addPropertyNode("options")
                .addConstraintViolation();
    }
}
