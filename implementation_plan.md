# SRU Canteen App - Implementation Plan

## 1. Project Overview

A web-based canteen management system enabling students/staff to order food and admins to manage the canteen operations efficiently.

## 2. Technology Stack

* **Frontend**: React.js (via Vite), Vanilla CSS (modern, responsive).
* **Backend**: Node.js, Express.js.
* **Database**: MongoDB (Mongoose for ODM).
* **Real-time Communication**: Socket.io (for order status updates).
* **Authentication**: JSON Web Tokens (JWT) + bcrypt.
* **Payment**: Mock Payment Gateway (or Stripe integration preparation).

## 3. Architecture

* **Client-Server**: Decoupled `client` (frontend) and `server` (backend).
* **Real-time Layer**: Socket connection for "New Order" alerts to Admin and "Status Update" alerts to Users.

## 4. Implementation Phases

### Phase 1: Project Setup & Infrastructure

* [ ] Initialize Project Repository.
* [ ] Setup **Server** (Node/Express).
* [ ] Setup **Client** (Vite + React).
* [ ] Configure basic CORS and Database connection (MongoDB).
* [ ] Create basic folder structure (Routes, Controllers, Models on backend; Components, Pages on frontend).

### Phase 2: Authentication & User Roles

* [ ] **Backend**:
  * Design `User` schema (name, email, passwordHash, role: 'user' | 'admin').
  * Implement Auth Routes: `POST /api/auth/register`, `POST /api/auth/login`.
  * Implement JWT Middleware for protected routes.
* [ ] **Frontend**:
  * Create `Login` and `Signup` pages.
  * Implement Authentication Context to manage user session.
  * Create Protected Routes (redirect unauthenticated users).

### Phase 3: Menu Management (Admin Only)

* [ ] **Backend**:
  * Design `MenuItem` schema (name, description, price, category, image, isAvailable).
  * CRUD API: `GET /items`, `POST /items` (Admin), `PUT /items/:id` (Admin), `DELETE /items/:id`.
* [ ] **Frontend**:
  * **Admin Dashboard**: "Manage Menu" section.
  * Forms to add/edit food items.
  * Toggle availability (In Stock / Out of Stock).

### Phase 4: Browsing & Ordering (User Side)

* [ ] **Client**:
  * **Home/Menu Page**: Display items by category.
  * **Cart Functionality**: Add/Remove items, calculate total.
  * **Place Order**: Submit order details to backend.
* [ ] **Server**:
  * Design `Order` schema (userId, items, totalAmount, status: 'pending' | 'preparing' | 'ready' | 'completed', paymentStatus).
  * API `POST /orders` to create an order.

### Phase 5: Real-Time Updates & Order Management

* [ ] **Socket.io Integration**:
  * Server emits `newOrder` to Admin room when order is placed.
  * Server emits `orderStatusUpdated` to specific User room when Admin updates status.
* [ ] **Admin Dashboard**:
  * Live "Active Orders" board (Kanban or List view).
  * One-click status update buttons.
* [ ] **User Dashboard**:
  * "My Orders" page showing live status of current orders.

### Phase 6: Analytics & Polish

* [ ] **Analytics**: Simple stats endpoints (Total Revenue, Most Ordered Items).
* [ ] **UI/UX Polish**:
  * Responsive design for mobile (critical for students).
  * Loading states, Success/Error toasts.
  * **Aesthetics**: Glassmorphism effects, modern fonts, smooth transitions.

## 5. Directory Structure Plan

```
sru-canteen-app/
├── client/              # React Vite Frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # Auth & Cart Context
│   │   ├── pages/       # Login, Menu, AdminDashboard, etc.
│   │   ├── hooks/       # Custom hooks
│   │   └── App.jsx
│   └── index.css        # Global Vanilla CSS
├── server/              # Node Express Backend
│   ├── config/          # DB connection
│   ├── controllers/     # Route logic
│   ├── models/          # Mongoose Schemas
│   ├── routes/          # API Endpoints
│   └── index.js         # Entry point (App + Socket.io)
└── README.md
```
