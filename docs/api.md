# The Pookie Haus – REST API Specification (FastAPI)

Base URL: `http://localhost:8000/api/v1`

## 1. Authentication Endpoints
- `POST /auth/register` - Create customer or staff account
- `POST /auth/login` - Authenticate via email & password, returns JWT bearer token
- `POST /auth/logout` - Invalidate session token
- `GET /auth/me` - Retrieve current authenticated user profile and roles

## 2. Product & Category Endpoints
- `GET /categories` - List active bakery categories (NY Cookies, Brownies, Tres Leches, Cheesecakes, Spoonfuls)
- `POST /categories` - [Admin] Create new category
- `GET /products` - List available products with category filtering, search, sorting, and pagination
  - Query parameters: `category_id`, `is_bestseller`, `search`, `limit`, `offset`
- `GET /products/{id}` - Retrieve single product details with images, variants, and addons
- `POST /products` - [Admin] Create new product
- `PATCH /products/{id}` - [Admin] Update product fields, prices, availability
- `DELETE /products/{id}` - [Admin] Soft-delete product

## 3. Order Management Endpoints
- `POST /orders` - Place a new customer order (validates items, prices, delivery fee)
- `GET /orders/{order_number}` - Retrieve order details by public reference
- `GET /orders` - [Admin] List all orders with status filtering (PENDING, PREPARING, OUT_FOR_DELIVERY, etc.)
- `PATCH /orders/{id}/status` - [Admin] Update order progression status

## 4. Payment & Gateway Endpoints
- `POST /payments/create-order` - Generate Razorpay Order ID for online checkout
- `POST /payments/verify` - Verify Razorpay signature cryptographic hash (`razorpay_order_id`, `razorpay_payment_id`, `razorpay_signature`)
- `POST /payments/webhook` - Secure webhook handler for asynchronous gateway confirmation

## 5. Inventory Endpoints
- `GET /inventory` - [Admin] List current stock, low stock warnings, out-of-stock indicators
- `PATCH /inventory/{product_id}` - [Admin] Concurrency-safe stock adjustment
- `GET /inventory/movements` - [Admin] Audit log of all stock movements

## 6. Reports & Analytics Endpoints
- `GET /reports/sales` - [Admin] Daily, weekly, and monthly gross sales & volume
- `GET /reports/bestsellers` - [Admin] Top-performing items by quantity and revenue

