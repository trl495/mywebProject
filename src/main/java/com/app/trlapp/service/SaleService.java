package com.app.trlapp.service;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.app.trlapp.dto.SaleResponseDto;
import com.app.trlapp.model.Item;
import com.app.trlapp.model.Sale;
import com.app.trlapp.model.SaledItem;
import com.app.trlapp.repository.ItemRepository;
import com.app.trlapp.repository.SaleRepository;

import jakarta.transaction.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final ItemRepository itemRepository;
    private final ItemService itemService;

    public SaleService(SaleRepository saleRepository,
                       ItemRepository itemRepository,
                       ItemService itemService) {
        this.saleRepository = saleRepository;
        this.itemRepository = itemRepository;
        this.itemService = itemService;
    }

    @Transactional
    @CacheEvict(value = "salesCache", allEntries = true)
    public SaleResponseDto saveSale(Sale incoming) {

        // ---------- 1. BASIC VALIDATION ----------
        if (incoming.getSaledItems() == null || incoming.getSaledItems().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Sale must contain at least one item");
        }
        if (incoming.getCustomerName() == null || incoming.getCustomerName().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Customer name is required");
        }

        // ---------- 2. MERGE DUPLICATE ITEMS + QTY GUARD ----------
        // Same item payload-la rendu thadava vandhaa quantities merge pannuvom
        Map<UUID, Integer> qtyByItem = new LinkedHashMap<>();
        for (SaledItem si : incoming.getSaledItems()) {
            if (si.getId() == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Item id is required for every sale item");
            }
            if (si.getQuantity() <= 0) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Quantity must be at least 1 (negative/zero not allowed)");
            }
            qtyByItem.merge(si.getId(), si.getQuantity(), Integer::sum);
        }

        // ---------- 3. VALIDATE FIRST — STOCK TOUCH PANNAADHA ----------
        // FIX: munnadi loop-leye deduct pannom → oru item fail aanaalum
        // matha items stock poidum. Ippo ellam validate aana appuram dhaan deduct.
        Map<UUID, Item> itemsById = new LinkedHashMap<>();
        List<String> errors = new ArrayList<>();

        for (Map.Entry<UUID, Integer> entry : qtyByItem.entrySet()) {
            // Fresh DB read (cache bypass — stock accurate-a irukkanum)
            Optional<Item> itemOpt = itemRepository.findById(entry.getKey());

            if (itemOpt.isEmpty()) {
                errors.add("Item with ID '" + entry.getKey() + "' not found");
                continue;
            }
            Item item = itemOpt.get();
            int requested = entry.getValue();

            if (requested > item.getStock()) {
                errors.add("Item '" + item.getItemName() + "' has only "
                        + item.getStock() + " in stock, requested " + requested);
            }
            itemsById.put(entry.getKey(), item);
        }

        if (!errors.isEmpty()) {
            // Exception throw → @Transactional rollback → stock ONNUME maaraadhu ✅
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    String.join(" | ", errors));
        }

        // ---------- 4. ATOMIC DEDUCT + SERVER-SIDE PRICING ----------
        // Client anupura price/totalAmount/stock ellam IGNORE.
        // DB item price dhaan source of truth — bill tampering impossible.
        Sale sale = new Sale(); // client id ignore — eppovum NEW sale dhaan
        sale.setCustomerName(incoming.getCustomerName().trim());

        List<SaledItem> lines = new ArrayList<>();

        for (Map.Entry<UUID, Integer> entry : qtyByItem.entrySet()) {
            Item item = itemsById.get(entry.getKey());
            int qty = entry.getValue();

            // DB-level atomic guard: stock >= qty naa mattum deduct aagum
            int updated = itemRepository.deductStock(item.getId(), qty);
            if (updated == 0) {
                // Vera cashier indha item-a already vaangitaar → full rollback
                throw new ResponseStatusException(HttpStatus.CONFLICT,
                        "Stock just changed for '" + item.getItemName()
                                + "'. Please refresh and try again.");
            }

            SaledItem line = new SaledItem();
            line.setItemName(item.getItemName());
            line.setCategory(item.getCategory());
            line.setPrice(item.getPrice());              // DB price ✅
            line.setStock(item.getStock() - qty);        // remaining stock snapshot
            line.setQuantity(qty);
            line.setSaledItemAmount(qty * item.getPrice());
            lines.add(line);
        }

        sale.setSaledItems(lines);
        sale.calculateTotals(); // totals SERVER-la compute ✅

        Sale saved = saleRepository.save(sale);

        // Stock maariduchu → items cache refresh (next search-la fresh stock)
        itemService.evictItemCache();

        SaleResponseDto response = new SaleResponseDto();
        response.setSale(saved);
        response.addMessage("Sale completed successfully. Total: " + saved.getTotalAmount());
        return response;
    }

    @Transactional
    @Cacheable(value = "salesCache", key = "'cat:' + #categoryName")
    public List<Sale> getSalesByCategory(String categoryName) {
        return saleRepository.findAll().stream()
                .filter(sale -> sale.getSaledItems().stream()
                        .anyMatch(si -> si.getCategory() != null
                                && si.getCategory().equalsIgnoreCase(categoryName)))
                .collect(Collectors.toList());
    }

    @Transactional
    @Cacheable(value = "salesCache", key = "'id:' + #id")
    public Optional<Sale> getSaleById(UUID id) {
        return saleRepository.findById(id);
    }

    @Transactional
    @Cacheable(value = "salesCache", key = "'all'")
    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }
}
