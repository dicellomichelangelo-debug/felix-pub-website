package com.pubwebsite.backend.controller;

import com.pubwebsite.backend.dto.MenuDtos.CategoryDto;
import com.pubwebsite.backend.service.MenuService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/menu")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<CategoryDto> getMenu() {
        return menuService.getPublicMenu();
    }
}