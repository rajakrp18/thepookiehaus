# The Pookie Haus – System Architecture & Technical Specification

**Client:** The Pookie Haus  
**Location:** Newtown, Kolkata, West Bengal, India  
**Brand Identity:** Warm, playful, homemade, premium dessert boutique  
**Developed by:** Zewardesk  

---

## 1. Executive Summary & Design Direction

The Pookie Haus is a boutique home bakery in Newtown, Kolkata, specializing in gourmet NY-style cookies, fudgy brownies, artisan Tres Leches, baked cheesecakes, and custom dessert tubs.

### Brand Design Tokens
- **Butter Yellow:** `#F2D46F` (Warm, comforting primary brand tone)
- **Vanilla Cream:** `#FFF8E9` (Soft background tone for dessert cards & pages)
- **Chocolate Brown:** `#633B29` (Deep, rich bakery typography & primary buttons)
- **Warm Peach:** `#DDA18A` (Accent tone for badges, highlights & category cards)
- **Dark Cocoa:** `#402317` (High-contrast footer & footer typography)
- **Whipped White:** `#FFFFFF` (Card surfaces & crisp contrast elements)

### Typography
- **Display / Headings:** *Fraunces* (expressive, warm serif with soft curves)
- **Body & Navigation:** *Nunito Sans* / *DM Sans* (friendly, legible, geometric rounded sans-serif)

---

## 2. Monorepo Architecture Overview

```mermaid
flowchart TD
    subgraph ClientLayer [Customer & Admin Interfaces]
        CustomerStore[Customer Web Storefront\nNext.js 15 App Router]
        AdminDashboard[Admin Bakery Management\n/admin Protected Routes]
    end

    subgraph StateAndCache [Frontend State & Client Layer]
        ZustandStore[Zustand Cart & Customization Store\nPersisted Local Storage]
        TanStackQuery[TanStack Query\nClient Fetching & Cache]
    end

    subgraph APILayer [FastAPI Backend Service]
        FastAPIMain[FastAPI REST API Gateway]
        AuthRouter[/api/v1/auth]
        ProductRouter[/api/v1/products]
        OrderRouter[/api/v1/orders]
        PaymentRouter[/api/v1/payments]
        InventoryRouter[/api/v1/inventory]
        ReportRouter[/api/v1/reports]
    end

    subgraph CoreServices [Business Logic & Integrations]
        RazorpayService[Razorpay Gateway & Webhook Signature Verification]
        WhatsAppService[WhatsApp Order Link & Notification Dispatcher]
        InventoryEngine[Concurrency-Safe Inventory & Stock Allocator]
        EmailService[SMTP / Transactional Email Dispatcher]
    end

    subgraph Persistence [Database & Cloud Storage]
        PostgreSQL[(PostgreSQL Relational DB)]
        Cloudinary[(Cloudinary Product & Asset Storage)]
    end

    CustomerStore --> ZustandStore
    CustomerStore --> TanStackQuery
    AdminDashboard --> TanStackQuery

    TanStackQuery --> FastAPIMain

    FastAPIMain --> AuthRouter
    FastAPIMain --> ProductRouter
    FastAPIMain --> OrderRouter
    FastAPIMain --> PaymentRouter
    FastAPIMain --> InventoryRouter
    FastAPIMain --> ReportRouter

    PaymentRouter --> RazorpayService
    OrderRouter --> WhatsAppService
    OrderRouter --> InventoryEngine
    OrderRouter --> EmailService

    AuthRouter --> PostgreSQL
    ProductRouter --> PostgreSQL
    OrderRouter --> PostgreSQL
    PaymentRouter --> PostgreSQL
    InventoryRouter --> PostgreSQL
    ReportRouter --> PostgreSQL
    ProductRouter --> Cloudinary
```

---

## 3. High-Level Ordering Flow

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Customer (Mobile / Desktop)
    participant Storefront as Next.js Storefront
    participant Cart as Zustand Cart Store
    participant API as FastAPI Backend
    participant Razorpay as Razorpay Payment Gateway
    participant DB as PostgreSQL Database
    actor Admin as Bakery Kitchen / Admin

    Customer->>Storefront: Browse desserts (Cookies, Brownies, Tres Leches)
    Customer->>Storefront: Select customizations (Flavour, sweetness, add-on ice cream)
    Customer->>Cart: Add items to Cart
    Customer->>Storefront: Open Checkout & enters details (Newtown address, delivery slot, notes)
    Customer->>API: POST /api/v1/orders (Create pending order with item snapshot)
    API->>DB: Insert Order, OrderItems, lock/check inventory
    API->>Razorpay: Create Razorpay Order (amount in paise, INR)
    Razorpay-->>API: razorpay_order_id
    API-->>Storefront: Order ID + Razorpay checkout payload
    Customer->>Razorpay: Complete UPI / Card payment
    Razorpay-->>Storefront: payment_id + signature
    Storefront->>API: POST /api/v1/payments/verify (signature verification)
    API->>DB: Update Payment Status = PAID, Order Status = CONFIRMED
    API->>Admin: Push real-time notification / WhatsApp webhook
    API-->>Storefront: Confirmation response + WhatsApp direct order link
    Storefront->>Customer: Render Order Confirmation & tracking details
```

---

## 4. Phase 1 Deliverables
1. Design system implementation in Tailwind CSS matching brand tokens (`#F2D46F`, `#FFF8E9`, `#633B29`, `#DDA18A`, `#402317`).
2. Expressive typography matching Fraunces + Nunito Sans.
3. Interactive announcement bar with Newtown baking alerts.
4. Header with logo, responsive mobile navigation drawer, and active cart counter badge.
5. Hero section matching client design mockup with arched bakery visuals and dual CTAs.
6. Category quick-navigation pills with dessert illustrations.
7. Bestseller section with live interactive product cards, prices from real menu, badges, and Add to Cart.
8. Interactive customizer modal supporting sweetness level, extra chocolate drizzle, and ice cream add-ons.
9. "Baked fresh. Packed with love." brand features banner with custom hand-drawn bakery icons.
10. Authentic customer testimonials from the Newtown shop.
11. Responsive cart drawer with instant subtotal calculation, coupon discounts, and delivery fee calculation.
12. WhatsApp direct ordering integration formatted for Newtown orders.

