# 🛒 ShopDash — React Auth & Shopping Cart App

A fully functional React application featuring authentication, protected routing, product browsing, and cart management — built as a task submission for Chaintech.

---

## 📌 Overview

This project demonstrates a production-ready React SPA (Single Page Application) with:

- ✅ User authentication (Register / Login)
- ✅ Protected routes using React Router v6
- ✅ Global state management via React Context API
- ✅ Product listing with search & filtering
- ✅ Shopping cart with quantity management
- ✅ Toast notification system
- ✅ Session timer with auto-logout

---

## 🚀 Tech Stack

| Layer            | Technology         |
| ---------------- | ------------------ |
| Framework        | React 18           |
| Routing          | React Router v6    |
| State Management | Context API        |
| Styling          | Tailwind CSS v3    |
| Auth             | Token-based (localStorage) |
| Build Tool       | Vite               |
| Search           | Fuse.js            |
| Notifications    | react-hot-toast    |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx             # Responsive nav with session timer
│   ├── ProtectedRoute.jsx     # Auth guard for private routes
│   ├── ProductCard.jsx        # Product display card
│   ├── CartItem.jsx           # Cart item row with controls
│   ├── StatCard.jsx           # Dashboard stat card
│   ├── NavCard.jsx            # Dashboard navigation card
│   └── Toast.jsx              # Global toast notification
├── context/
│   ├── AuthContext.jsx        # Authentication state & logic
│   └── CartContext.jsx        # Cart state & operations
├── hooks/
│   ├── useAuth.js             # Auth context hook
│   ├── useCart.js             # Cart context hook
│   └── useSession.js         # Session countdown timer
├── pages/
│   ├── Register.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Products.jsx
│   ├── Cart.jsx
│   └── Profile.jsx
├── utils/
│   └── localStorage.js       # All localStorage operations
└── App.jsx                    # Root routing configuration
```

---

## 🔐 Authentication Flow

```
User visits app
      │
      ▼
  / → redirects to /login
      │
  ┌───┴────────────────┐
  │                    │
/login              /register
  │                    │
  └────────┬───────────┘
           │  (on success)
           ▼
    Protected Routes
  /dashboard, /products,
  /cart, /profile
```

- Unauthenticated users are automatically redirected to `/login`
- Authenticated users are prevented from revisiting login/register pages
- Sessions expire after **5 minutes** with auto-logout and toast notification

---

## 🛡️ Protected Routes — Key Implementation

All private pages are grouped under a single `ProtectedRoute` parent using React Router v6's layout route pattern with `<Outlet />`.

```jsx
<Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/products"  element={<Products />} />
  <Route path="/cart"      element={<Cart />} />
  <Route path="/profile"   element={<Profile />} />
</Route>
```

**Why `<Outlet />`?**

`<Outlet />` acts as a placeholder inside the parent route, telling React Router "render the matched child route here". This avoids repeating the `<ProtectedRoute>` wrapper on each individual route.

**ProtectedRoute component:**

```jsx
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js >= 16
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git

# Navigate into the project
cd your-repo-name

# Install dependencies
npm install

# Start the development server
npm run dev
```

App runs at **http://localhost:5173** by default.

---

## 📄 Available Routes

| Route        | Access         | Description            |
| ------------ | -------------- | ---------------------- |
| `/`          | Public         | Redirects to `/login`  |
| `/login`     | Public         | User login page        |
| `/register`  | Public         | New user registration  |
| `/dashboard` | 🔒 Protected  | User dashboard         |
| `/products`  | 🔒 Protected  | Browse products        |
| `/cart`      | 🔒 Protected  | Shopping cart           |
| `/profile`   | 🔒 Protected  | User profile           |

---

## 🧠 Context Architecture

### AuthContext
Manages user session state — login, logout, registration, profile updates, and persisting auth session.

### CartContext
Manages cart operations using `useReducer` — add item, remove item, increase/decrease quantity, clear cart. Cart state is persisted to localStorage.

Both contexts wrap the entire app so any component can consume them via `useAuth()` and `useCart()` hooks.

---

## ✅ Features Implemented

- [x] User Registration & Login
- [x] Auth session persistence (survives page refresh)
- [x] 5-minute session timer with auto-logout
- [x] Protected routing (grouped with single ProtectedRoute + Outlet)
- [x] Product listing from DummyJSON API
- [x] Fuse.js fuzzy search on products
- [x] Category filter buttons
- [x] Skeleton loading states
- [x] Add / remove items from cart
- [x] Cart quantity management
- [x] Cart persistence in localStorage
- [x] Order summary with totals
- [x] Profile editing with validation
- [x] Toast notifications for user feedback
- [x] Fully responsive (mobile, tablet, desktop)
- [x] Mobile hamburger menu

---

## 👨‍💻 Author

Submitted to **Chaintech** as part of the frontend task assessment.

---

## 📝 License

This project is submitted for evaluation purposes only.
