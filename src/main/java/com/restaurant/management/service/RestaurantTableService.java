package com.restaurant.management.service;

import com.restaurant.management.entity.RestaurantTable;
import com.restaurant.management.exception.ResourceNotFoundException;
import com.restaurant.management.repository.RestaurantTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RestaurantTableService {

    @Autowired
    private RestaurantTableRepository tableRepository;

    public List<RestaurantTable> getAll() {
        return tableRepository.findAll();
    }

    public List<RestaurantTable> getByStatus(String status) {
        return tableRepository.findByStatus(status);
    }

    public RestaurantTable getById(Long id) {
        return tableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Table lama helin, id: " + id));
    }

    public RestaurantTable create(RestaurantTable table) {
        return tableRepository.save(table);
    }

    public RestaurantTable update(Long id, RestaurantTable updated) {
        RestaurantTable existing = getById(id);
        existing.setTableNumber(updated.getTableNumber());
        existing.setCapacity(updated.getCapacity());
        existing.setStatus(updated.getStatus());
        return tableRepository.save(existing);
    }

    public RestaurantTable updateStatus(Long id, String status) {
        RestaurantTable existing = getById(id);
        existing.setStatus(status);
        return tableRepository.save(existing);
    }

    public void delete(Long id) {
        RestaurantTable existing = getById(id);
        tableRepository.delete(existing);
    }
}
