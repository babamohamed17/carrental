package com.carrental.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "cars")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Car {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String brand;
    
    @Column(nullable = false)
    private String model;
    
    @Column(name = "`year`", nullable = false)
    private Integer year;
    
    @Column(nullable = false)
    private String category;
    
    @Column(nullable = false)
    private String transmission;
    
    @Column(nullable = false)
    private String fuelType;
    
    @Column(nullable = false)
    private Integer seats;
    
    @Column(nullable = false)
    private Double pricePerDay;
    
    private String imagePath;
    
    @Column(nullable = false)
    private Boolean available = true;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
