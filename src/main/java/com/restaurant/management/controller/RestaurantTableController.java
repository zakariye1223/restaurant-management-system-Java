package com.restaurant.management.controller;

import com.restaurant.management.entity.RestaurantTable;
import com.restaurant.management.service.RestaurantTableService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tables")
public class RestaurantTableController {

    @Autowired
    private RestaurantTableService tableService;

    @GetMapping
    public ResponseEntity<List<RestaurantTable>> getAll() {
        return ResponseEntity.ok(tableService.getAll());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<RestaurantTable>> getByStatus(@PathVariable String status) {
        return ResponseEntity.ok(tableService.getByStatus(status));
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantTable> getById(@PathVariable Long id) {
        return ResponseEntity.ok(tableService.getById(id));
    }

    @PostMapping
    public ResponseEntity<RestaurantTable> create(@Valid @RequestBody RestaurantTable table) {
        return ResponseEntity.ok(tableService.create(table));
    }

    @PutMapping("/{id}")
    public ResponseEntity<RestaurantTable> update(@PathVariable Long id, @Valid @RequestBody RestaurantTable table) {
        return ResponseEntity.ok(tableService.update(id, table));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<RestaurantTable> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(tableService.updateStatus(id, body.get("status")));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        tableService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
