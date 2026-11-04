# The Pookie Haus – Database Architecture & Entity Relationship Diagram

## 1. Relational ER Diagram

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ ADDRESSES : has
    ROLES ||--o{ USERS : assigned_to

    CATEGORIES ||--o{ PRODUCTS : categorizes
    PRODUCTS ||--o{ PRODUCT_IMAGES : contains
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRODUCT_ADDONS : offers
    PRODUCTS ||--o| INVENTORY : tracks
    INVENTORY ||--o{ INVENTORY_MOVEMENTS : logs

    ORDERS ||--|{ ORDER_ITEMS : contains
    ORDER_ITEMS ||--o{ ORDER_CUSTOMISATIONS : includes
    ORDERS ||--o{ PAYMENTS : generates
    COUPONS ||--o{ ORDERS : applied_to

    USERS {
        uuid id PK
        string email UK
        string phone UK
        string full_name
        string hashed_password
        uuid role_id FK
        boolean is_active
        datetime created_at
        datetime updated_at
    }

    ROLES {
        uuid id PK
        string name UK "admin, staff, customer"
        string permissions
    }

    CATEGORIES {
        uuid id PK
        string name UK
        string slug UK
        string description
        string icon_url
        int sort_order
        boolean is_active
    }

    PRODUCTS {
        uuid id PK
        uuid category_id FK
        string name
        string slug UK
        string short_description
        text detailed_description
        decimal base_price
        boolean is_bestseller
        boolean is_eggless
        boolean is_available
        boolean is_made_to_order
        datetime created_at
        datetime updated_at
    }

    PRODUCT_IMAGES {
        uuid id PK
        uuid product_id FK
        string image_url
        string alt_text
        int display_order
        boolean is_primary
    }

    PRODUCT_VARIANTS {
        uuid id PK
        uuid product_id FK
        string variant_name "Single, Box of 3, Box of 6"
        decimal price_adjustment
        boolean is_default
    }

    PRODUCT_ADDONS {
        uuid id PK
        uuid product_id FK
        string addon_name "Add Ice Cream Scoop, Extra Dark Drizzle"
        decimal price
        boolean is_available
    }

    INVENTORY {
        uuid id PK
        uuid product_id FK UK
        int current_stock
        int reserved_stock
        int low_stock_threshold
        boolean track_stock
        datetime updated_at
    }

    INVENTORY_MOVEMENTS {
        uuid id PK
        uuid inventory_id FK
        int quantity_change
        string movement_type "PURCHASE, ORDER_RESERVE, ADJUSTMENT, SPOILAGE"
        string reference_order_id
        string reason
        datetime created_at
    }

    ORDERS {
        uuid id PK
        string order_number UK
        uuid user_id FK "nullable for guest checkout"
        string customer_name
        string customer_phone
        string customer_email
        string fulfillment_type "DELIVERY, PICKUP"
        text delivery_address
        string delivery_landmark
        string delivery_slot
        decimal subtotal
        decimal delivery_fee
        decimal discount_amount
        decimal final_total
        string order_status "PENDING, CONFIRMED, PREPARING, READY_FOR_PICKUP, OUT_FOR_DELIVERY, COMPLETED, CANCELLED"
        string notes
        uuid coupon_id FK
        datetime created_at
        datetime updated_at
    }

    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        string product_name_snapshot
        decimal unit_price_snapshot
        int quantity
        decimal total_price
    }

    ORDER_CUSTOMISATIONS {
        uuid id PK
        uuid order_item_id FK
        string customization_type "SWEETNESS, FLAVOUR, ADDON"
        string option_name
        decimal price_delta
    }

    PAYMENTS {
        uuid id PK
        uuid order_id FK
        string payment_gateway "RAZORPAY, CASH, UPI_MANUAL"
        string gateway_order_id
        string gateway_payment_id
        string gateway_signature
        decimal amount
        string currency "INR"
        string payment_status "PENDING, SUCCESS, FAILED, REFUNDED"
        jsonb metadata
        datetime created_at
    }

    COUPONS {
        uuid id PK
        string code UK
        string discount_type "PERCENTAGE, FLAT"
        decimal discount_value
        decimal minimum_order_amount
        datetime expires_at
        boolean is_active
    }
```

