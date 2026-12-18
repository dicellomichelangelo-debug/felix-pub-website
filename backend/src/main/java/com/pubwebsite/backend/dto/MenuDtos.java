package com.pubwebsite.backend.dto;

import java.math.BigDecimal;
import java.util.List;

public class MenuDtos {

    public record MenuItemDto(
            Long id,
            String name,
            String description,
            BigDecimal price,
            String image,
            boolean onTap) {
    }

    public record CategoryDto(
            Long id,
            String slug,
            String category,
            String note,
            List<MenuItemDto> items) {
    }
}