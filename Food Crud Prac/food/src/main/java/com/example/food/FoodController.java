package com.example.foodordering.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.foodordering.model.Food;
import com.example.foodordering.service.FoodService;

@RestController
@RequestMapping("/api/foods")
public class FoodController {

    @Autowired
    private FoodService service;

    // CREATE
    @PostMapping
    public String addFood(@RequestBody Food food) {

        int result = service.addFood(food);

        return result > 0
                ? "Food item added successfully"
                : "Food item not added";
    }

    // READ - All food items
    @GetMapping
    public List<Food> getAllFood() {

        return service.getAllFood();
    }

    // READ - Available food items
    @GetMapping("/available")
    public List<Food> getAvailableFood() {

        return service.getAvailableFood();
    }

    // UPDATE
    @PutMapping("/{id}")
    public String updateFood(
            @PathVariable int id,
            @RequestBody Food food) {

        int result = service.updateFood(id, food);

        return result > 0
                ? "Food item updated successfully"
                : "Food item not found";
    }

    // DELETE
    @DeleteMapping("/{id}")
    public String deleteFood(@PathVariable int id) {

        int result = service.deleteFood(id);

        return result > 0
                ? "Food item deleted successfully"
                : "Food item not found";
    }
}