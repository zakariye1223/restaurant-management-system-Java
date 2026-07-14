package com.restaurant.management.dto;

import lombok.Data;

import java.util.List;

@Data
public class CreateOrderRequest {
    private Long tableId;
    private List<OrderItemRequest> items;

    @Data
    public static class OrderItemRequest {
        private Long menuItemId;
        private Integer quantity;
    }
}
