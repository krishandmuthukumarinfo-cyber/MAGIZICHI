package com.example.product;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProductService {

    @Autowired
    ProductRepository repo;

    public String productInsert(Product i) {
        repo.save(i);
        return "Product inserted Successfully";
    }

    public List<Product> productView() {
        return repo.findAll();
    }

    public String productUpdate(Product i) {
        repo.save(i);
        return "Data Updated Successfully";
    }

    public String productDelete(int id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return "Food Deleted SuccessFully";
        }
        return "Food Deleted SuccessFully";
    }

}