package com.pubwebsite.backend.service;

import com.pubwebsite.backend.dto.MenuDtos.CategoryDto;
import com.pubwebsite.backend.dto.MenuDtos.MenuItemDto;
import com.pubwebsite.backend.entity.Category;
import com.pubwebsite.backend.entity.MenuItem;
import com.pubwebsite.backend.repository.CategoryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MenuService {

    private final CategoryRepository categoryRepository;

    public MenuService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<CategoryDto> getPublicMenu() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(this::toDto)
                .toList();
    }

    private CategoryDto toDto(Category c) {
        List<MenuItemDto> items = c.getItems().stream()
                .filter(MenuItem::isAvailable)
                .map(i -> new MenuItemDto(
                        i.getId(),
                        i.getName(),
                        i.getDescription(),
                        i.getPrice(),
                        i.getImageUrl(),
                        i.isOnTap()))
                .toList();
        return new CategoryDto(c.getId(), c.getSlug(), c.getName(), c.getNote(), items);
    }
}