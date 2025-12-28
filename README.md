# SRU Canteen App

A modern, real-time canteen management system designed to streamline food ordering and kitchen operations for SRU. This application allows students and staff to browse the menu, place orders, and track their status in real-time, while providing administrators with tools to manage the menu and incoming orders efficiently.

## 🚀 Features

* **User Authentication**: Secure Login and Signup for Users and Admins.
* **Menu Browsing**: Browse food items by categories (Snacks, Main Course, Drinks, etc.).
* **Search & Filter**: Easily find favorite items.
* **Cart System**: Add items to cart and review before ordering.
* **Real-time Ordering**: Instant order placement and tracking.
* **Live Updates**: Real-time order status updates using Socket.io (Pending -> Preparing -> Ready -> Completed).
* **Admin Dashboard**:
  * Manage Menu Items (Add, Update, Remove, Toggle Availability).
  * View and Manage Active Orders in real-time.
* **Responsive Design**: Fully responsive interface for mobile and desktop.

## 🛠️ Technology Stack

* **Frontend**: React.js (Vite), Vanilla CSS (Modern, Responsive).
* **Backend**: Node.js, Express.js.
* **Database**: MongoDB (Mongoose).
* **Real-time**: Socket.io.
* **Authentication**: JWT (JSON Web Tokens).

## 📂 Project Structure

```
SRU_CANTEEN/
├── client/              # React Frontend accessible at http://localhost:5173
├── server/              # Node Backend API accessible at http://localhost:5000
├── images/              # Project assets
└── README.md            # Project Documentation
```

## ⚡ Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v14 or higher)
* [MongoDB](https://www.mongodb.com/) (Optional: Only required for persistent data. The app runs in Mock DB mode if MongoDB is not detected).

### 1. Setup Backend (Server)

Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

Start the backend server:

```bash
# Development mode (with auto-restart)
npm run dev

# OR Production start
npm start
```

The server will start on `http://localhost:5000`.

### 2. Setup Frontend (Client)

Open a new terminal, navigate to the `client` directory and install dependencies:

```bash
cd client
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`.

## 📝 Environment Variables

Create a `.env` file in the `server` directory with the following (optional for defaults):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## 👥 Usage

1. **Register/Login**: Create an account to start ordering.
2. **Admin Access**: (Configure admin logic in backend or seed data) to access the Dashboard.
3. **Place Order**: Add items to cart and checkout.
4. **Track Order**: Watch your order status change in real-time on the dashboard!

---
*Created for SRU Canteen Automation Project.*
