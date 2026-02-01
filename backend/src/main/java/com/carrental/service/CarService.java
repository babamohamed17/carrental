package com.carrental.service;

import com.carrental.entity.Car;
import com.carrental.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CarService {
    
    private final CarRepository carRepository;
    
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }
    
    public List<Car> getAvailableCars() {
        return carRepository.findByAvailable(true);
    }
    
    public Car getCarById(Long id) {
        return carRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Car not found"));
    }
    
    public List<Car> filterCars(String category, String brand, Double minPrice, Double maxPrice, Boolean available) {
        return carRepository.findByFilters(category, brand, minPrice, maxPrice, available);
    }
    
    public Car createCar(Car car) {
        return carRepository.save(car);
    }
    
    public Car updateCar(Long id, Car carDetails) {
        Car car = getCarById(id);
        car.setBrand(carDetails.getBrand());
        car.setModel(carDetails.getModel());
        car.setYear(carDetails.getYear());
        car.setCategory(carDetails.getCategory());
        car.setTransmission(carDetails.getTransmission());
        car.setFuelType(carDetails.getFuelType());
        car.setSeats(carDetails.getSeats());
        car.setPricePerDay(carDetails.getPricePerDay());
        car.setImagePath(carDetails.getImagePath());
        car.setAvailable(carDetails.getAvailable());
        return carRepository.save(car);
    }
    
    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }
}
