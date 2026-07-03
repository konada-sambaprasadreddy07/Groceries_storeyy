# Greenfield Market

A full-stack groceries store app: a React + Vite storefront backed by a
small Node/Express API. Browse produce, dairy, bakery, pantry, and
beverages by category or search, add items to a cart, and check out to
get an order confirmation.

## Folder structure

```
groceries_store/
├── backend/                   Express API
│   ├── server.js              App entry point
│   ├── .env.example           Copy to .env to configure PORT / CLIENT_ORIGIN
│   └── src/
│       ├── data/products.js   Seed catalog (24 products, 5 categories)
│       ├── store/db.js        In-memory data store (products/carts/orders)
│       ├── controllers/       Request handlers (products, cart, orders)
│       ├── routes/            Express routers, mounted under /api
│       └── middleware/        Error handling
│
├── frontend/                  React storefront (Vite)
│   ├── index.html
│   ├── .env.example           Copy to .env to point at your API URL
│   └── src/
│       ├── api/client.js      Fetch wrapper for the backend API
│       ├── context/           Cart state (React Context)
│       ├── components/        Header, CategoryNav, ProductCard, CartDrawer...
│       ├── pages/              Home, Checkout, OrderConfirmation
│       ├── App.jsx            Routes and layout
│       └── index.css          Design tokens + all component styles
└── README.md
```

## Running it locally

You'll need Node 18+.

**1. Start the API**

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The API listens on `http://localhost:4000` (health check at `/api/health`).

**2. Start the storefront**

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`. The dev server proxies API calls to
`http://localhost:4000` via `VITE_API_URL` in `.env`.

## API reference

| Method | Path                              | Description                          |
|--------|-----------------------------------|---------------------------------------|
| GET    | `/api/products`                   | List products (`?category=`, `?q=`)   |
| GET    | `/api/products/categories`        | List categories                       |
| GET    | `/api/products/:id`                | Get one product                       |
| GET    | `/api/cart/:cartId`                | Get a cart                            |
| POST   | `/api/cart/:cartId/items`          | Add `{ productId, qty }` to a cart    |
| PATCH  | `/api/cart/:cartId/items/:productId` | Update line quantity (`{ qty }`)    |
| DELETE | `/api/cart/:cartId/items/:productId` | Remove a line                       |
| DELETE | `/api/cart/:cartId`                 | Empty a cart                        |
| POST   | `/api/orders/:cartId`               | Place an order (`{ customer: { name, address, notes } }`) |
| GET    | `/api/orders/detail/:orderId`       | Look up an order                    |

## Notes

- Data lives in memory (see `backend/src/store/db.js`) and resets whenever
  the API restarts. Swap that module for a real database when you're ready.
- The cart is identified by a random id generated once and stored in the
  browser's `localStorage`, so it persists across reloads on the same device.
- Free delivery kicks in over $50 subtotal; otherwise a flat $4.99 fee plus
  7% tax is added at checkout (see `backend/src/controllers/orders.controller.js`).
