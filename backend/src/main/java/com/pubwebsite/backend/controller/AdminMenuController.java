package com.pubwebsite.backend.controller;

import com.pubwebsite.backend.dto.AdminDtos.AdminCategoryDto;
import com.pubwebsite.backend.dto.AdminDtos.AdminItemDto;
import com.pubwebsite.backend.dto.AdminDtos.ItemRequest;
import com.pubwebsite.backend.service.AdminMenuService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminMenuController {

    private final AdminMenuService adminMenuService;

    public AdminMenuController(AdminMenuService adminMenuService) {
        this.adminMenuService = adminMenuService;
    }

    @GetMapping("/menu")
    public List<AdminCategoryDto> getFullMenu() {
        return adminMenuService.getFullMenu();
    }

    @PostMapping("/items")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminItemDto createItem(@Valid @RequestBody ItemRequest request) {
        return adminMenuService.createItem(request);
    }

    @PutMapping("/items/{id}")
    public AdminItemDto updateItem(@PathVariable Long id,
                                   @Valid @RequestBody ItemRequest request) {
        return adminMenuService.updateItem(id, request);
    }

    @DeleteMapping("/items/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteItem(@PathVariable Long id) {
        adminMenuService.deleteItem(id);
    }
}