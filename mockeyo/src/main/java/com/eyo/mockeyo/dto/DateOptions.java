package com.eyo.mockeyo.dto;

import lombok.Value;

import java.time.LocalDateTime;

@Value
public class DateOptions {
    LocalDateTime from;
    LocalDateTime to;
    String format;
}
