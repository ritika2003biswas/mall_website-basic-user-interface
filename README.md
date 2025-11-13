# Shopping Mall Web Application

A complete shopping mall web application built with Spring Boot (backend) and HTML/CSS/JavaScript (frontend).

## Features

### User Management
- **User Registration**: Users can register with username, name, password, email, phone, and address
- **User Login**: Secure authentication with encrypted passwords
- **User Profile**: Each user has a unique ID, username, and name

### Product Management
- **Product Catalog**: Browse all available products
- **Product Details**: View product name, description, price, category, stock, and images
- **Search**: Search products by name
- **Filter**: Filter products by category
- **Categories**: Electronics, Clothing, Footwear, Accessories

### Security
- Password encryption using BCrypt
- Spring Security configuration
- Session management with localStorage
- CORS enabled for API access

## Technology Stack

### Backend
- **Spring Boot 3.1.5**
- **Spring Data JPA** - Database operations
- **Spring Security** - Authentication and authorization
- **H2 Database** - In-memory database
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript (ES6+)** - Dynamic functionality
- **Fetch API** - REST API calls

## Project Structure

```
mall-tns/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── mall/
│       │           ├── ShoppingMallApplication.java
│       │           ├── config/
│       │           │   ├── DataInitializer.java
│       │           │   └── SecurityConfig.java
│       │           ├── controller/
│       │           │   ├── AuthController.java
│       │           │   └── ProductController.java
│       │           ├── dto/
│       │           │   ├── AuthResponse.java
│       │           │   ├── LoginRequest.java
│       │           │   └── RegisterRequest.java
│       │           ├── model/
│       │           │   ├── Product.java
│       │           │   └── User.java
│       │           ├── repository/
│       │           │   ├── ProductRepository.java
│       │           │   └── UserRepository.java
│       │           └── service/
│       │               ├── ProductService.java
│       │               └── UserService.java
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── login.html
│               ├── register.html
│               ├── styles.css
│               ├── login.js
│               ├── register.js
│               └── shop.js
├── pom.xml
└── README.md
```

## Setup and Installation

### Prerequisites
- Java 17 or higher
- Maven 3.6+ (or use the included Maven wrapper)

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd "c:\Users\Uday Biswas\OneDrive\Desktop\mall tns"
   ```

2. **Set JAVA_HOME (Windows PowerShell)**
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-18.0.1.1"
   ```

3. **Build the project**
   ```bash
   .\mvnw.cmd clean install
   ```

4. **Run the application**
   ```bash
   .\mvnw.cmd spring-boot:run
   ```

5. **Access the application**
   - Open browser and navigate to: `http://localhost:8080/login.html`
   - Or directly: `http://localhost:8080`

## Usage

### 1. Register a New User
- Navigate to `http://localhost:8080/register.html`
- Fill in the registration form:
  - Full Name (required)
  - Username (required)
  - Password (required)
  - Email (optional)
  - Phone (optional)
  - Address (optional)
- Click "Register"
- You'll be redirected to the login page

### 2. Login
- Navigate to `http://localhost:8080/login.html`
- Enter your username and password
- Click "Login"
- Upon successful login, you'll be redirected to the shopping page

### 3. Browse Products
- After logging in, you'll see the product catalog
- Use the search bar to find specific products
- Filter by category using the dropdown
- View product details including:
  - Product image
  - Name and description
  - Price
  - Category
  - Stock availability

### 4. Logout
- Click the "Logout" button in the top-right corner
- You'll be redirected to the login page

## API Endpoints

### Authentication APIs
- **POST** `/api/auth/register` - Register a new user
- **POST** `/api/auth/login` - User login

### Product APIs
- **GET** `/api/products` - Get all products
- **GET** `/api/products/{id}` - Get product by ID
- **GET** `/api/products/category/{category}` - Get products by category
- **GET** `/api/products/search?name={name}` - Search products by name
- **POST** `/api/products` - Create new product
- **PUT** `/api/products/{id}` - Update product
- **DELETE** `/api/products/{id}` - Delete product

## Database

### H2 Console
- Access H2 console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:malldb`
- Username: `sa`
- Password: (leave empty)

### Sample Data
The application comes with 8 pre-loaded products:
1. Smartphone - $599.99 (Electronics)
2. Laptop - $1299.99 (Electronics)
3. Headphones - $199.99 (Electronics)
4. T-Shirt - $29.99 (Clothing)
5. Jeans - $59.99 (Clothing)
6. Sneakers - $89.99 (Footwear)
7. Watch - $249.99 (Accessories)
8. Backpack - $79.99 (Accessories)

## User Entity Structure
```java
User {
    Long id           // Auto-generated unique identifier
    String username   // Unique username for login
    String password   // Encrypted password
    String name       // Full name of the user
    String email      // Email address (optional)
    String phone      // Phone number (optional)
    String address    // Address (optional)
}
```

## Security Features
- Passwords are encrypted using BCrypt
- Session management using localStorage
- Protected routes - must be logged in to access shopping page
- CORS enabled for cross-origin requests

## Responsive Design
The frontend is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Troubleshooting

### Port Already in Use
If port 8080 is already in use, change it in `application.properties`:
```properties
server.port=8081
```

### Java Not Found
Make sure JAVA_HOME is set correctly:
```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-18.0.1.1"
```

### Maven Issues
If Maven wrapper doesn't work, install Maven manually or use an IDE like IntelliJ IDEA or Eclipse.

## Future Enhancements
- Shopping cart functionality
- Order management
- Payment integration
- Admin panel for product management
- Product reviews and ratings
- Wishlist feature
- Email notifications
- JWT token-based authentication

## License
This project is created for educational purposes.

## Author
Created as a demonstration of Spring Boot and web development.
