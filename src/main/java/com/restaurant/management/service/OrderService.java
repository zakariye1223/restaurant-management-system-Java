package com.restaurant.management.service;

import com.restaurant.management.dto.CreateOrderRequest;
import com.restaurant.management.entity.*;
import com.restaurant.management.exception.ResourceNotFoundException;
import com.restaurant.management.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RestaurantTableService tableService;

    @Autowired
    private MenuItemService menuItemService;

    public List<Order> getAll() {
        return orderRepository.findAll();
    }

    public Order getById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order lama helin, id: " + id));
    }

    public Order create(CreateOrderRequest request, User waiter) {
        RestaurantTable table = tableService.getById(request.getTableId());

        Order order = new Order();
        order.setTable(table);
        order.setUser(waiter);
        order.setStatus("PENDING");

        BigDecimal total = BigDecimal.ZERO;

        for (CreateOrderRequest.OrderItemRequest itemReq : request.getItems()) {
            MenuItem menuItem = menuItemService.getById(itemReq.getMenuItemId());

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(itemReq.getQuantity());
            orderItem.setUnitPrice(menuItem.getPrice());

            BigDecimal subtotal = menuItem.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity()));
            orderItem.setSubtotal(subtotal);

            total = total.add(subtotal);
            order.getOrderItems().add(orderItem);
        }

        order.setTotalAmount(total);

        // Mark table as OCCUPIED once an order is placed
        tableService.updateStatus(table.getId(), "OCCUPIED");

        return orderRepository.save(order);
    }

    public Order updateStatus(Long id, String status) {
        Order existing = getById(id);
        existing.setStatus(status);
        Order saved = orderRepository.save(existing);

        // Free up the table when order is completed or cancelled
        if ("COMPLETED".equalsIgnoreCase(status) || "CANCELLED".equalsIgnoreCase(status)) {
            tableService.updateStatus(existing.getTable().getId(), "AVAILABLE");
        }
        return saved;
    }

    public void delete(Long id) {
        Order existing = getById(id);
        orderRepository.delete(existing);
    }
}
