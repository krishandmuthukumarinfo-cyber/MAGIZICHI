package com.example.foodordering.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.foodordering.model.Food;
import com.example.foodordering.repository.FoodRepository;

@Service
public class FoodService {

    @Autowired
    private FoodRepository repository;

    public int addFood(Food food) {
        return repository.addFood(food);
    }

    public List<Food> getAllFood() {
        return repository.getAllFood();
    }

    public List<Food> getAvailableFood() {
        return repository.getAvailableFood();
    }

    public int updateFood(int id, Food food) {
        return repository.updateFood(id, food);
    }

    public int deleteFood(int id) {
        return repository.deleteFood(id);
    }
}