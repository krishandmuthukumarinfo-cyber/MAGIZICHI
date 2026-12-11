package com.example.product;

import org.springframework.web.bind.annotation.RestController;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;





@RestController
@RequestMapping("/product")
public class ProductController {

    @Autowired
    ProductService ser;

    @PostMapping("/insert")
    public String productInsert(@RequestBody Product i) {
          return ser.productInsert(i);
    }

    @GetMapping("/view")
    public List<Product> productView() {
        return ser.productView();
    }

    @PutMapping("/update")
    public String productUpdate(@RequestBody Product i) {
        return ser.productUpdate(i);
    }

    @DeleteMapping("/delete/ {id}")
    public String productDelete(@PathVariable int id)
    {
        return ser.productDelete(id);
    }


}