package com.mall.config;

import com.mall.model.Product;
import com.mall.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        // Initialize some sample products (prices in Indian Rupees)
        if (productRepository.count() == 0) {
            productRepository.save(new Product(null, "Smartphone", "Latest Android smartphone with 128GB storage", 49999.00, "Electronics", 50, "phone.jpeg"));
            productRepository.save(new Product(null, "Laptop", "High-performance laptop with 16GB RAM", 107999.00, "Electronics", 30, "Laptop.jpeg"));
            productRepository.save(new Product(null, "Headphones", "Wireless noise-canceling headphones", 16599.00, "Electronics", 100, "headphones.jpeg"));
            productRepository.save(new Product(null, "T-Shirt", "Cotton casual t-shirt", 2499.00, "Clothing", 200, "shirt.jpeg"));
            productRepository.save(new Product(null, "Jeans", "Classic blue denim jeans", 4999.00, "Clothing", 150, "jeans.jpeg"));
            productRepository.save(new Product(null, "Sneakers", "Comfortable running sneakers", 7499.00, "Footwear", 80, "shoes.jpeg"));
            productRepository.save(new Product(null, "Watch", "Elegant wristwatch with leather strap", 20799.00, "Accessories", 40, "watch.jpeg"));
            productRepository.save(new Product(null, "Backpack", "Durable travel backpack", 6649.00, "Accessories", 60, "backpack.jpeg"));
        }
    }
}
