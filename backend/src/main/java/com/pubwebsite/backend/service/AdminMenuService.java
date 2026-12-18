package com.pubwebsite.backend.service;

import com.pubwebsite.backend.dto.AdminDtos.AdminCategoryDto;
import com.pubwebsite.backend.dto.AdminDtos.AdminItemDto;
import com.pubwebsite.backend.entity.Category;
import com.pubwebsite.backend.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminMenuService {

    private final CategoryRepository categoryRepository;

    public AdminMenuService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminCategoryDto> getFullMenu() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(this::toDto)
                .toList();
    }

    private AdminCategoryDto toDto(Category c) {
        List<AdminItemDto> items = c.getItems().stream()
                .map(i -> new AdminItemDto(
                        i.getId(), i.getName(), i.getDescription(), i.getPrice(),
                        i.getImageUrl(), i.isOnTap(), i.isAvailable()))
                .toList();
        return new AdminCategoryDto(c.getId(), c.getSlug(), c.getName(), c.getNote(), items);
    }
}