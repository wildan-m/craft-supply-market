# Craft Supply Market

A full-featured online marketplace for craft supplies. Artisans and craft enthusiasts can browse a curated catalog of yarn, fabric, beads, tools, and paper goods, add items to their cart, and check out with delivery tracking from order placement through final delivery.

## Features

- **Product Catalog** - Browse craft supplies organized by category (Yarn, Fabric, Beads & Jewelry, Tools, Paper & Stationery). Each product has detailed descriptions, pricing, and stock availability.
- **Shopping Cart** - Add items, adjust quantities, and review your order before checkout. Cart state persists across page reloads.
- **Checkout & Order Placement** - Enter shipping details and place orders. Customers receive an order number for tracking.
- **Delivery Agent Assignment** - Orders are automatically assigned to available delivery agents upon placement.
- **Order Status Tracking** - Visual timeline showing order progress through five stages: Placed, Confirmed, Picked Up, In Transit, and Delivered. Each status update includes timestamps and optional notes.
- **Admin Dashboard** - Manage the product catalog, view order summaries, monitor delivery agent assignments, and update order statuses.

## Tech Stack

- **Framework** - Next.js 14 with App Router
- **Language** - TypeScript
- **Styling** - Tailwind CSS
- **Database** - SQLite via Prisma ORM
- **State Management** - React Context for cart, server components for data fetching

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Database Setup

```bash
npx prisma db push
npm run db:seed
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the storefront.

### Admin Panel

Navigate to [http://localhost:3000/admin](http://localhost:3000/admin) to access the admin dashboard where you can manage products and monitor orders.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| POST | `/api/products` | Create a new product |
| GET | `/api/orders` | List all orders |
| POST | `/api/orders` | Place a new order |
| PATCH | `/api/orders/[id]/status` | Update order delivery status |

## Project Structure

```
src/
  app/
    page.tsx              # Storefront homepage with product grid
    products/[id]/        # Product detail page
    cart/                 # Shopping cart
    checkout/             # Checkout form
    orders/[id]/          # Order tracking with delivery timeline
    admin/                # Admin dashboard
    admin/products/new/   # Add product form
    api/                  # REST API routes
  components/
    CartProvider.tsx       # Cart context and state management
    ProductCard.tsx        # Product display card
    OrderTimeline.tsx      # Delivery status visualization
    Navbar.tsx             # Navigation bar
  lib/
    db.ts                 # Prisma client singleton
    types.ts              # TypeScript types and utilities
prisma/
  schema.prisma           # Database schema
seed.ts                   # Database seed script
```
