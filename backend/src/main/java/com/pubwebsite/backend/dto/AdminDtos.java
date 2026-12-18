package com.pubwebsite.backend.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.List;

public class AdminDtos {

    public record AdminItemDto(
            Long id,
            String name,
            String description,
            BigDecimal price,
            String image,
            boolean onTap,
            boolean available) {
    }

    public record AdminCategoryDto(
            Long id,
            String slug,
            String category,
            String note,
            List<AdminItemDto> items) {
    }

    public record ItemRequest(
            @NotBlank(message = "Il nome è obbligatorio") String name,
            String description,
            @NotNull(message = "Il prezzo è obbligatorio")
            @DecimalMin(value = "0.00", message = "Il prezzo non può essere negativo") BigDecimal price,
            String image,
            Boolean onTap,
            Boolean available,
            @NotNull(message = "La categoria è obbligatoria") Long categoryId) {
    }
}