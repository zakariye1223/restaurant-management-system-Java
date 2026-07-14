package com.restaurant.management.service;

import com.restaurant.management.entity.Reservation;
import com.restaurant.management.entity.RestaurantTable;
import com.restaurant.management.exception.ResourceNotFoundException;
import com.restaurant.management.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private RestaurantTableService tableService;

    public List<Reservation> getAll() {
        return reservationRepository.findAll();
    }

    public Reservation getById(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reservation lama helin, id: " + id));
    }

    public Reservation create(Reservation reservation, Long tableId) {
        RestaurantTable table = tableService.getById(tableId);
        reservation.setTable(table);
        reservation.setStatus("PENDING");
        Reservation saved = reservationRepository.save(reservation);

        // Mark table as RESERVED
        tableService.updateStatus(tableId, "RESERVED");
        return saved;
    }

    public Reservation updateStatus(Long id, String status) {
        Reservation existing = getById(id);
        existing.setStatus(status);
        Reservation saved = reservationRepository.save(existing);

        // If cancelled, free up the table again
        if ("CANCELLED".equalsIgnoreCase(status)) {
            tableService.updateStatus(existing.getTable().getId(), "AVAILABLE");
        }
        return saved;
    }

    public void delete(Long id) {
        Reservation existing = getById(id);
        reservationRepository.delete(existing);
    }
}
