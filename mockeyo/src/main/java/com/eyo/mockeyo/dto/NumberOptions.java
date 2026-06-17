package com.eyo.mockeyo.dto;

import com.eyo.mockeyo.model.NumberSubtype;
import lombok.Value;

import java.math.BigDecimal;

@Value
public class NumberOptions {
    BigDecimal min;
    BigDecimal max;
    NumberSubtype subtype;
}
