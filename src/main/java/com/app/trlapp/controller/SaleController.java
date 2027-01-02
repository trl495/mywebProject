package com.app.trlapp.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.app.trlapp.dto.SaleResponseDto;
import com.app.trlapp.model.Sale;
import com.app.trlapp.service.SaleService;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/sales")
public class SaleController {

    private final SaleService saleService;

    public SaleController(SaleService saleService) {
        this.saleService = saleService;
    }

    // Create a sale — errors GlobalExceptionHandler-ku pogum
    @PostMapping
    public ResponseEntity<SaleResponseDto> createSale(@RequestBody Sale sale) {
        SaleResponseDto response = saleService.saveSale(sale);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sale> getSaleById(@PathVariable UUID id) {
        return saleService.getSaleById(id)
                .map(ResponseEntity::ok)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Sale not found for ID: " + id));
    }

    @GetMapping
    public ResponseEntity<List<Sale>> getAllSales() {
        return ResponseEntity.ok(saleService.getAllSales());
    }

    @GetMapping("/category/{categoryName}")
    public ResponseEntity<List<Sale>> getSalesByCategory(@PathVariable String categoryName) {
        List<Sale> sales = saleService.getSalesByCategory(categoryName);
        return sales.isEmpty()
                ? ResponseEntity.noContent().build()
                : ResponseEntity.ok(sales);
    }
}
