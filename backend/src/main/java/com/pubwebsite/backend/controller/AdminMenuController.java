package com.pubwebsite.backend.controller;

import com.pubwebsite.backend.dto.AdminDtos.AdminCategoryDto;
import com.pubwebsite.backend.service.AdminMenuService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
}