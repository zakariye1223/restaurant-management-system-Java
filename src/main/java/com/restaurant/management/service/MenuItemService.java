package com.restaurant.management.service;

import com.restaurant.management.entity.Category;
import com.restaurant.management.entity.MenuItem;
import com.restaurant.management.exception.ResourceNotFoundException;
import com.restaurant.management.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private CategoryService categoryService;

    public List<MenuItem> getAll() {
        return menuItemRepository.findAll();
    }

    public List<MenuItem> getAvailable() {
        return menuItemRepository.findByAvailableTrue();
    }

    public List<MenuItem> getByCategory(Long categoryId) {
        return menuItemRepository.findByCategoryId(categoryId);
    }

    public MenuItem getById(Long id) {
        return menuItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Menu item lama helin, id: " + id));
    }

    public MenuItem create(MenuItem menuItem, Long categoryId) {
        Category category = categoryService.getById(categoryId);
        menuItem.setCategory(category);
        return menuItemRepository.save(menuItem);
    }

    public MenuItem update(Long id, MenuItem updated, Long categoryId) {
        MenuItem existing = getById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setPrice(updated.getPrice());
        existing.setImageUrl(updated.getImageUrl());
        existing.setAvailable(updated.isAvailable());
        if (categoryId != null) {
            existing.setCategory(categoryService.getById(categoryId));
        }
        return menuItemRepository.save(existing);
    }

    public void delete(Long id) {
        MenuItem existing = getById(id);
        menuItemRepository.delete(existing);
    }
}
