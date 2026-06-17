package com.eyo.mockeyo.service;

import java.util.function.Supplier;

public record PreparedField(String name, Supplier<Object> supplier) {}
