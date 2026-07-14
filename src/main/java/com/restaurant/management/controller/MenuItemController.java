package com.restaurant.management.controller;

import com.restaurant.management.entity.MenuItem;
import com.restaurant.management.service.MenuItemService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/menu-items")
public class MenuItemController {

    @Autowired
    private MenuItemService menuItemService;

    @GetMapping
    public ResponseEntity<List<MenuItem>> getAll() {
        return ResponseEntity.ok(menuItemService.getAll());
    }

    @GetMapping("/available")
    public ResponseEntity<List<MenuItem>> getAvailable() {
        return ResponseEntity.ok(menuItemService.getAvailable());
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<MenuItem>> getByCategory(@PathVariable Long categoryId) {
        return ResponseEntity.ok(menuItemService.getByCategory(categoryId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MenuItem> getById(@PathVariable Long id) {
        return ResponseEntity.ok(menuItemService.getById(id));
    }

    @PostMapping
    public ResponseEntity<MenuItem> create(@Valid @RequestBody MenuItem menuItem,
                                            @RequestParam Long categoryId) {
        return ResponseEntity.ok(menuItemService.create(menuItem, categoryId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MenuItem> update(@PathVariable Long id,
                                            @Valid @RequestBody MenuItem menuItem,
                                            @RequestParam(required = false) Long categoryId) {
        return ResponseEntity.ok(menuItemService.update(id, menuItem, categoryId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        menuItemService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
