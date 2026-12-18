package com.pubwebsite.backend.dto;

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
}