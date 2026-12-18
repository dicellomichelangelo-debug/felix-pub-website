package com.pubwebsite.backend.controller;

import com.pubwebsite.backend.service.FileStorageService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminImageController {

    private final FileStorageService storageService;

    public AdminImageController(FileStorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping("/images")
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) {
        return Map.of("url", storageService.store(file));
    }
}