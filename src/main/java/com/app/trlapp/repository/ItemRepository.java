package com.app.trlapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.app.trlapp.model.Item;

import java.util.List;
import java.util.UUID;

public interface ItemRepository extends JpaRepository<Item, UUID> {

    List<Item> findByItemNameStartingWithIgnoreCase(String letter);

    List<Item> findByItemNameContainingIgnoreCase(String keyword);

    List<Item> findByCategoryIgnoreCase(String category);

    /**
     * Atomic stock deduction — DB-level guard.
     * stock >= qty condition UPDATE-laye check aagudhu, so concurrent sales safe.
     * Returns 1 = deducted, 0 = insufficient stock (someone else took it first).
     */
    @Modifying(clearAutomatically = true, flushAutomatically = true)
    @Query("UPDATE Item i SET i.stock = i.stock - :qty WHERE i.id = :id AND i.stock >= :qty")
    int deductStock(@Param("id") UUID id, @Param("qty") int qty);
}
