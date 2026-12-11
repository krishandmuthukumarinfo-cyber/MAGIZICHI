package com.example.foodordering.repository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.example.foodordering.model.Food;

@Repository
public class FoodRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private RowMapper<Food> rowMapper = (rs, rowNum) ->
        new Food(
            rs.getInt("id"),
            rs.getString("name"),
            rs.getDouble("price"),
            rs.getString("category"),
            rs.getBoolean("availability")
        );

    // CREATE
    public int addFood(Food food) {

        String sql = "INSERT INTO food(name, price, category, availability) "
                   + "VALUES (?, ?, ?, ?)";

        return jdbcTemplate.update(sql,
                food.getName(),
                food.getPrice(),
                food.getCategory(),
                food.isAvailability());
    }

    // READ - Display all food items
    public List<Food> getAllFood() {

        String sql = "SELECT * FROM food";

        return jdbcTemplate.query(sql, rowMapper);
    }

    // READ - Display available food items
    public List<Food> getAvailableFood() {

        String sql = "SELECT * FROM food WHERE availability = true";

        return jdbcTemplate.query(sql, rowMapper);
    }

    // UPDATE
    public int updateFood(int id, Food food) {

        String sql = "UPDATE food SET name=?, price=?, "
                   + "category=?, availability=? WHERE id=?";

        return jdbcTemplate.update(sql,
                food.getName(),
                food.getPrice(),
                food.getCategory(),
                food.isAvailability(),
                id);
    }

    // DELETE
    public int deleteFood(int id) {

        String sql = "DELETE FROM food WHERE id=?";

        return jdbcTemplate.update(sql, id);
    }
}