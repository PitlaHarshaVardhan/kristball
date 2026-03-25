# Military Asset Management System (MAMS)

MAMS is a secure, role-based, full-stack web application built for logging, tracking, evaluating, and assigning military assets across various bases. It features an intuitive dashboard for command oversight, strict JWT-based authentication, and a clean interface built to simulate modern production application standards.

## 🚀 Features

- **Role-Based Access Control (RBAC)**: Secure access tailored to hierarchy (Admin, Commander, Logistics Officer). Only authorized personnel can manage, purchase, or transfer assets.
- **Asset Registry Dashboard**: A global view of all tracked hardware (Vehicles, Weapons, Medical Supplies, etc.) with real-time value aggregations and statuses.
- **Acquisitions (Purchases)**: Track incoming assets precisely with detailed serial number mapping.
- **Logistics & Transfers**: Securely transfer assets between bases, tracking origin and destination securely.
- **Personnel Assignments**: Directly assign key hardware to logged personnel, ensuring end-to-end accountability.
- **Modern UI/UX**: Clean, responsive, military-themed interface with dark mode built completely from scratch using Vanilla CSS.

## 🛠 Tech Stack

**Frontend:**
- React (bootstrapped with Vite)
- Functional Components & React Hooks
- React Router (v6)
- Axios & Lucide React (Icons)
- Vanilla CSS (Semantic tokens, Flexbox/Grid layouts)

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT) Authentication
- bcryptjs (Password Hashing)

---

## 🏗 Setup Instructions

To get the application running locally, follow these steps:

### Prerequisites
- Node.js (v18+ recommended)
- A running instance of MongoDB (or a MongoDB Atlas connection string)

### 1. Database Setup
Make sure MongoDB is running on your machine on port `27017` or update your `.env` to point to an external cluster.

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   A `.env` file should already be present. If not, create one in the `backend/` directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/military_asset_management
   JWT_SECRET=superSecretKeyForJWTAuth123
   ```
4. Start the backend server:
   ```bash
   npm start
   ```
   *(Or `node server.js` / `nodemon server.js`)*. The server should run on `http://localhost:5000`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser at `http://localhost:5173`.

---

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register a new user (`name`, `email`, `password`, `role`, `base`)
- `POST /login` - Authenticate user & get JWT (`email`, `password`)
- `GET /profile` - Get logged-in user profile (Private)

### Assets (`/api/assets`)
- `GET /` - Fetch all assets (Supports query params: `?base=`, `?type=`, `?search=`) (Private)
- `GET /summary` - Fetch global dashboard analytical data (Private)
- `POST /purchases` - Acquire a new asset (Private: Admin, Commander, Logistics)
- `POST /transfers` - Transfer an asset to a new base (Private: Admin, Commander, Logistics)
- `POST /assignments` - Assign an asset to personnel (Private: Admin, Commander)

---

## 📂 Folder Structure

```text
/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection setup
│   ├── controllers/
│   │   ├── assetController.js # Handles logic for assets, transfers, assignments
│   │   └── authController.js  # Handles login and registration
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT and RBAC protection layer
│   │   └── errorMiddleware.js # Global error handler
│   ├── models/
│   │   ├── Asset.js           # Asset schema
│   │   ├── Assignment.js      # Assignment tracking schema
│   │   ├── Transfer.js        # Logistics tracking schema
│   │   └── User.js            # Personnel schema with password hashing
│   ├── routes/
│   │   ├── assetRoutes.js     # Express routes for assets
│   │   └── authRoutes.js      # Express routes for auth
│   ├── server.js              # Entry node server point
│   └── .env                   # Environment constants
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AssetModal.jsx # Detailed view abstraction modal
    │   │   └── Navbar.jsx     # Navigation bar & auth states
    │   ├── pages/
    │   │   ├── Assignments.jsx# Personnel assignment form
    │   │   ├── Dashboard.jsx  # Primary datatable and overview metrics
    │   │   ├── Login.jsx      # Authentication
    │   │   ├── Purchases.jsx  # Asset acquisition form
    │   │   ├── Register.jsx   # New user clearance
    │   │   └── Transfers.jsx  # Inter-base transfer form
    │   ├── services/
    │   │   └── api.js         # Axios interceptor config including JWT
    │   ├── App.jsx            # Routing and core layout wrapper
    │   ├── main.jsx           # React DOM render entry
    │   └── index.css          # Core custom styling (flex/grid, variables)
    ├── package.json           # Vite dependencies
    └── vite.config.js         # Application setup
```

## 🔐 Security Considerations
- Passwords are salted and hashed using `bcryptjs` before persisting to MongoDB.
- Route endpoints strictly check `req.user.role` through the custom `authorize` middleware array.
- The JWT is verified before reaching restricted parts of the backend. State and UI interactions respond purely to valid credentials via the frontend axios interceptors.

---
*Developed with modern best practices in MERN architecture.*
