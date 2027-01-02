package com.app.trlapp.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
public class SaledItem {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    private String itemName;
    private String category;
    private double price;          // Price per unit (DB item price — server set pannum)
    private int stock;             // Stock snapshot at sale time
    private int quantity;          // Quantity sold
    private double saledItemAmount; // FIX: int → double (decimal amounts safe)

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getItemName() {
        return itemName;
    }

    public void setItemName(String itemName) {
        this.itemName = itemName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public double getSaledItemAmount() {
        return saledItemAmount;
    }

    public void setSaledItemAmount(double saledItemAmount) {
        this.saledItemAmount = saledItemAmount;
    }

    public double getTotalPrice() {
        return quantity * price;
    }
}
