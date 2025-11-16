# Amazon-Style Full Stack App Plan (for Cline in VS Code)

This document contains:
- Overall architecture & tech stack
- Folder structure
- Data models
- API outline
- Step-by-step tasks as **ready-made prompts for Cline** (you can copy-paste them)
- A development checklist

---

## 1. Architecture & Tech Stack

**App type:** Amazon-style full-stack e-commerce app.

**Frontend:**
- React + Vite
- React Router
- State management: Context API or Redux Toolkit
- UI: Tailwind CSS or Material UI
- Axios for HTTP requests

**Backend:**
- Node.js + Express
- REST API
- JWT authentication
- bcrypt for password hashing

**Database:**
- MongoDB + Mongoose

**Other:**
- dotenv for environment variables
- cors for cross-origin support
- nodemon for dev server
- Optional: Stripe / Razorpay (test mode) for payments

**Monorepo structure:**
- `amazon-clone/`
  - `client/` → React frontend
  - `server/` → Node/Express backend

---

## 2. Features & Scope

### Phase 1 – MVP (Core)

1. **User Auth**
   - Signup, login, logout
   - JWT-based auth, protected routes
2. **Product Catalog**
   - List products with pagination
   - Filter by category
   - Product detail page
3. **Cart**
   - Add to cart (from list and detail pages)
   - Update quantity, remove item
   - Cart stored in frontend (localStorage) initially
4. **Checkout (Basic)**
   - Shipping address form
   - Place order (COD / dummy payment)
   - Store order in DB
5. **Orders**
   - View past orders
   - Order details page

### Phase 2 – Admin / Seller

6. **Admin Panel**
   - CRUD for products (create, update, delete)
   - View users and orders (read-only first)
7. **Inventory & Categories**
   - Categories for products
   - Track stock count

### Phase 3 – Enhancements

8. **Search & Filters**
   - Keyword search
   - Price / rating filters
9. **Payment Integration**
   - Stripe / Razorpay (test mode)
10. **Reviews & Ratings**
    - Users can rate + review products
    - Average rating shown on product cards
11. **Wishlist**
    - Add / remove from wishlist

You can stop at Phase 1 & 2 for a strong portfolio project.

---

## 3. Folder Structure (Monorepo)

```bash
amazon-clone/
  client/
    src/
      components/
      pages/
      context/ or store/
      hooks/
      services/     # API calls
      assets/
      App.jsx
      main.jsx
    index.html
    vite.config.js
    package.json

  server/
    src/
      config/
        db.js        # Mongo connection
      models/
        User.js
        Product.js
        Order.js
        Category.js
      middleware/
        authMiddleware.js
        errorMiddleware.js
      routes/
        authRoutes.js
        productRoutes.js
        orderRoutes.js
        adminRoutes.js
      controllers/
        authController.js
        productController.js
        orderController.js
        adminController.js
      utils/
        generateToken.js
      server.js
    package.json

  .env
  README.md
```

---

## 4. Data Models (Mongoose Schemas)

### 4.1 User

```js
// server/src/models/User.js
{
  name: String,
  email: { type: String, unique: true },
  password: String,
  isAdmin: { type: Boolean, default: false },
  createdAt: Date,
  updatedAt: Date
}
```

### 4.2 Product

```js
// server/src/models/Product.js
{
  name: String,
  description: String,
  brand: String,
  category: String,
  price: Number,
  countInStock: Number,
  image: String,     // URL
  rating: Number,    // average rating
  numReviews: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### 4.3 Order

```js
// server/src/models/Order.js
{
  user: { type: ObjectId, ref: 'User' },
  orderItems: [
    {
      product: { type: ObjectId, ref: 'Product' },
      name: String,
      qty: Number,
      price: Number,
      image: String
    }
  ],
  shippingAddress: {
    fullName: String,
    address: String,
    city: String,
    postalCode: String,
    country: String
  },
  paymentMethod: String,
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String
  },
  itemsPrice: Number,
  shippingPrice: Number,
  taxPrice: Number,
  totalPrice: Number,
  isPaid: Boolean,
  paidAt: Date,
  isDelivered: Boolean,
  deliveredAt: Date,
  createdAt: Date
}
```

---

## 5. API Outline

**Base URL:** `http://localhost:5000/api`

### 5.1 Auth

- `POST /api/auth/register` – Register new user
- `POST /api/auth/login` – Login and receive JWT
- `GET /api/auth/profile` – Get logged-in user (protected)

### 5.2 Products

- `GET /api/products`  
  - Supports query params: `?keyword=&page=&category=&sort=`
- `GET /api/products/:id`
- **Admin only:**
  - `POST /api/products`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`

### 5.3 Orders

- `POST /api/orders` – Create order
- `GET /api/orders/my` – Get orders of logged-in user
- `GET /api/orders/:id` – Get single order details
- **Admin only:**
  - `GET /api/orders` – List all orders

*(Cart can be handled purely on frontend at first using localStorage.)*

---

## 6. Development Checklist

You can literally tick these off as you build.

### Setup

- [ ] Create monorepo with `client` and `server` folders
- [ ] Initialize Vite + React in `client`
- [ ] Initialize Node + Express in `server`
- [ ] Add core dependencies (`express`, `mongoose`, `dotenv`, `cors`, `nodemon`, etc.)
- [ ] Connect to MongoDB using Mongoose

### Backend – Auth

- [ ] Create `User` model
- [ ] Implement password hashing with bcrypt
- [ ] Implement JWT generation
- [ ] Create auth routes: register, login, profile
- [ ] Add auth middleware to validate JWT

### Backend – Products

- [ ] Create `Product` model
- [ ] Implement `GET /api/products` (list + pagination + search)
- [ ] Implement `GET /api/products/:id`
- [ ] Implement admin product CRUD routes

### Backend – Orders

- [ ] Create `Order` model
- [ ] Implement `POST /api/orders`
- [ ] Implement `GET /api/orders/my`
- [ ] Implement `GET /api/orders/:id`
- [ ] Implement admin `GET /api/orders`

### Frontend – Base

- [ ] Setup React Router
- [ ] Implement main layout + navbar
- [ ] Create pages: Home, Login, Register, Product Detail, Cart, Profile

### Frontend – Auth

- [ ] Implement login & register forms
- [ ] Connect forms to backend
- [ ] Store JWT + user info in localStorage
- [ ] Protect profile & order routes

### Frontend – Products

- [ ] Fetch and display products on home
- [ ] Create product card component
- [ ] Create product detail page
- [ ] Add “Add to Cart” button

### Frontend – Cart & Checkout

- [ ] Implement global cart state + localStorage
- [ ] Create cart page with quantity update & remove
- [ ] Create shipping form page
- [ ] Create place-order page and call `POST /api/orders`
- [ ] Create orders list page (for user) and order detail page

### Admin Panel

- [ ] Create admin-only product list page
- [ ] Create product create/edit forms
- [ ] Create admin orders list page
- [ ] Protect admin routes on frontend

---

## 7. Ready-to-Use Cline Prompts

### Task 1 – Initialize Project

**Prompt:**

> Create a monorepo folder structure named `amazon-clone` with `client` (React + Vite) and `server` (Node + Express).  
> - In `client`, set up React with Vite, React Router, and axios.  
> - In `server`, set up Express, dotenv, mongoose, cors, and nodemon.  
> - Add npm scripts:  
>   - In `server/package.json`: `"dev": "nodemon src/server.js"`  
>   - In `client/package.json`: `"dev": "vite"`  
> Also create a `README.md` with basic instructions.

---

### Task 2 – MongoDB Connection

**Prompt:**

> In `server/src/config/db.js`, implement a function to connect to MongoDB using Mongoose.  
> Use `MONGO_URI` from `.env`.  
> Import and call this function in `src/server.js`.  
> Ensure the server listens on `PORT` from `.env` (default 5000).  
> Add basic error handling middleware.

---

### Task 3 – User Model & Auth Routes

**Prompt:**

> Implement JWT-based authentication:  
> - Create `User` model in `server/src/models/User.js` with fields: name, email, password, isAdmin.  
> - Hash password using bcrypt before saving.  
> - Create `authRoutes.js` and `authController.js` with endpoints:  
>   - `POST /api/auth/register`  
>   - `POST /api/auth/login`  
>   - `GET /api/auth/profile` (protected)  
> - Implement `authMiddleware.js` to verify JWT (`Authorization: Bearer <token>`).  
> - Add `generateToken.js` helper.

---

### Task 4 – Product Model & APIs

**Prompt:**

> Create `Product` model and CRUD endpoints:  
> - Model fields: name, description, brand, category, price, countInStock, image, rating, numReviews.  
> - `GET /api/products` (with pagination and optional keyword search `?keyword=`).  
> - `GET /api/products/:id`.  
> - Admin-only routes:  
>   - `POST /api/products`  
>   - `PUT /api/products/:id`  
>   - `DELETE /api/products/:id`  
> Use `authMiddleware` and an `admin` check for protected routes.

---

### Task 5 – Order Model & APIs

**Prompt:**

> Implement `Order` model and routes:  
> - `POST /api/orders` to create order from cart items and shipping address.  
> - `GET /api/orders/my` to get orders for logged-in user.  
> - `GET /api/orders/:id` to get order details (owner or admin).  
> - Admin: `GET /api/orders` to list all orders.  
> Include prices (itemsPrice, shippingPrice, taxPrice, totalPrice) and flags (isPaid, isDelivered).

---

### Task 6 – Frontend Layout & Routing

**Prompt:**

> In `client`, build the main layout:  
> - Navbar with logo, search bar (non-functional first), cart icon, and user menu (login/logout).  
> - Pages:  
>   - `/` → Home with product grid  
>   - `/login`, `/register`  
>   - `/product/:id`  
>   - `/cart`  
>   - `/profile`  
> Use React Router and a context or redux store to manage global user state (auth token).

---

### Task 7 – Frontend Auth Integration

**Prompt:**

> Implement authentication in frontend:  
> - Build `Login` and `Register` pages that call backend: `/api/auth/login` and `/api/auth/register`.  
> - On success, save JWT + user info in localStorage and global state.  
> - Show “Hello, <name>” and “Logout” in navbar when logged in.  
> - Protect `/profile` route (redirect to login if not authenticated).

---

### Task 8 – Products UI

**Prompt:**

> Implement product listing and detail pages:  
> - Home page fetches `/api/products` and displays cards (image, name, price, rating).  
> - Clicking a product card opens `/product/:id` which fetches details.  
> - Add an “Add to Cart” button on detail page.

---

### Task 9 – Cart Functionality

**Prompt:**

> Implement cart state on frontend:  
> - Store cart items in global state + localStorage.  
> - Show cart count in navbar.  
> - `/cart` page shows items with quantity selector, price, subtotal.  
> - Buttons: “Remove”, “Proceed to Checkout”.

---

### Task 10 – Checkout & Orders

**Prompt:**

> Create checkout flow:  
> - Pages: `/shipping`, `/place-order`, `/orders`, `/orders/:id`.  
> - Shipping form saves address in state/localStorage.  
> - “Place Order” calls `POST /api/orders`.  
> - `/orders` fetches `/api/orders/my`.  
> - `/orders/:id` shows a single order detail.

---

### Task 11 – Admin Panel

**Prompt:**

> Add admin-only pages:  
> - Product list with edit/delete buttons.  
> - Product create/edit form.  
> - Orders list (read-only).  
> - Restrict these routes to `isAdmin` users; redirect others.
> Also add a simple admin link in the navbar when `isAdmin` is true.

---

## 8. How to Use This File

1. Save this file in your project root as `cline-amazon-clone-plan.md` (or any name you like).
2. Open Cline in VS Code.
3. Copy each **Task prompt** section and paste it into Cline one by one.
4. Let Cline generate and edit the required files, then run and test your app.

Happy building 🚀
