package com.pubwebsite.backend.service;

import com.pubwebsite.backend.dto.AdminDtos.AdminCategoryDto;
import com.pubwebsite.backend.dto.AdminDtos.AdminItemDto;
import com.pubwebsite.backend.dto.AdminDtos.ItemRequest;
import com.pubwebsite.backend.entity.Category;
import com.pubwebsite.backend.entity.MenuItem;
import com.pubwebsite.backend.repository.CategoryRepository;
import com.pubwebsite.backend.repository.MenuItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AdminMenuService {

    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;

    public AdminMenuService(CategoryRepository categoryRepository,
                            MenuItemRepository menuItemRepository) {
        this.categoryRepository = categoryRepository;
        this.menuItemRepository = menuItemRepository;
    }

    @Transactional(readOnly = true)
    public List<AdminCategoryDto> getFullMenu() {
        return categoryRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public AdminItemDto createItem(ItemRequest request) {
        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Categoria non trovata"));

        MenuItem item = new MenuItem();
        item.setName(request.name().trim());
        item.setDescription(blankToNull(request.description()));
        item.setPrice(request.price());
        item.setImageUrl(blankToNull(request.image()));
        item.setOnTap(Boolean.TRUE.equals(request.onTap()));
        item.setAvailable(request.available() == null || request.available());
        item.setDisplayOrder(category.getItems().size() + 1);
        item.setCategory(category);

        return toItemDto(menuItemRepository.save(item));
    }

    @Transactional
    public AdminItemDto updateItem(Long id, ItemRequest request) {
        MenuItem item = menuItemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Prodotto non trovato"));

        Category category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Categoria non trovata"));

        // se cambia categoria, va in fondo alla nuova
        if (!item.getCategory().getId().equals(category.getId())) {
            item.setDisplayOrder(category.getItems().size() + 1);
            item.setCategory(category);
        }

        item.setName(request.name().trim());
        item.setDescription(blankToNull(request.description()));
        item.setPrice(request.price());
        item.setImageUrl(blankToNull(request.image()));
        item.setOnTap(Boolean.TRUE.equals(request.onTap()));
        item.setAvailable(request.available() == null || request.available());

        return toItemDto(item);
    }

    @Transactional
    public void deleteItem(Long id) {
        if (!menuItemRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Prodotto non trovato");
        }
        menuItemRepository.deleteById(id);
    }

    private AdminCategoryDto toDto(Category c) {
        List<AdminItemDto> items = c.getItems().stream().map(this::toItemDto).toList();
        return new AdminCategoryDto(c.getId(), c.getSlug(), c.getName(), c.getNote(), items);
    }

    private AdminItemDto toItemDto(MenuItem i) {
        return new AdminItemDto(i.getId(), i.getName(), i.getDescription(), i.getPrice(),
                i.getImageUrl(), i.isOnTap(), i.isAvailable());
    }

    private String blankToNull(String s) {
        return (s == null || s.isBlank()) ? null : s.trim();
    }
}