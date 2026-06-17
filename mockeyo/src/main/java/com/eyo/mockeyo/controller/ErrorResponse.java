package com.eyo.mockeyo.controller;

import java.util.List;

public record ErrorResponse(int status, List<String> errors) {}