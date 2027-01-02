package com.app.trlapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import com.app.trlapp.model.Item;
import com.app.trlapp.repository.ItemRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    @Autowired
    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    @CacheEvict(value = "itemsList", allEntries = true)
    public Item saveItem(Item item) {
        return itemRepository.save(item);
    }

    @Cacheable(value = "itemsList", key = "'all'")
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    @Cacheable(value = "itemsList", key = "'id:' + #id")
    public Optional<Item> getItemById(UUID id) {
        return itemRepository.findById(id);
    }

    // FIX: allEntries — list cache-um evict aaganum, illana stale stock kaatum
    @CacheEvict(value = "itemsList", allEntries = true)
    public Item updateItem(UUID id, Item updatedItem) {
        Item item = itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found with ID: " + id));

        item.setItemName(updatedItem.getItemName());
        item.setCategory(updatedItem.getCategory());
        item.setPrice(updatedItem.getPrice());
        item.setStock(updatedItem.getStock());
        return itemRepository.save(item);
    }

    @CacheEvict(value = "itemsList", allEntries = true)
    public void deleteItem(UUID id) {
        itemRepository.deleteById(id);
    }

    // Sale aana appuram stock maaridum — items cache refresh panna helper
    @CacheEvict(value = "itemsList", allEntries = true)
    public void evictItemCache() {
        // Cache eviction mattum — body thevai illa
    }

    public List<Item> searchItemsByStartingLetter(String letter) {
        return itemRepository.findByItemNameStartingWithIgnoreCase(letter);
    }

    public List<Item> searchItemsByKeyword(String keyword) {
        return itemRepository.findByItemNameContainingIgnoreCase(keyword);
    }

    public List<Item> findByCategory(String category) {
        return itemRepository.findByCategoryIgnoreCase(category);
    }
}
