# Takkies Online Store - Frontend

A modern, responsive e-commerce user interface built with **React** and **Material-UI**. This application serves as the storefront for a sneaker retailer, providing a seamless shopping experience from product discovery to secure checkout.

---

## 🎨 Key Features
* **Dynamic Product Catalog:** Fetches and displays products in real-time from the Takkies Node.js API.
* **Category Filtering:** Intuitive navigation to browse sneakers by specific categories.
* **Interactive Shopping Cart:** Real-time UI updates for adding, removing, and adjusting item quantities.
* **Secure Checkout Flow:** Integrated with JWT-protected endpoints to ensure user data privacy.
* **Responsive Design:** Optimized for mobile, tablet, and desktop using Material-UI’s grid system.

---

## 🛠 Tech Stack
* **Framework:** React.js
* **UI Library:** Material-UI (MUI), TailwindCSS
* **State Management:** React Hooks (useState, useEffect)
* **API Client:** Axios (for communicating with the Node.js/PostgreSQL backend)
* **Routing:** React Router

---

## 🚀 Frontend Architecture
The application follows a component-based architecture to ensure code reusability and maintainability:

* **/components:** Reusable UI elements like Buttons, Product Cards, and Navigation bars.
* **/pages:** Main views including Home, Product Detail, Cart, and Login/Signup.
* **/hooks:** Custom React Hooks that encapsulate all logic for fetching and posting data. This separates the business logic from the UI components, making the codebase easier to test and maintain.
* **/context:** (If applicable) Global state management for authentication and cart persistence.



---

## 🔌 API Integration
This frontend consumes the **Takkies Backend API**. Key integrations include:

| Feature | API Endpoint Interaction |
| :--- | :--- |
| **User Login** | `POST /api/v1/login` - Stores JWT in LocalStorage/Cookies |
| **Catalog** | `GET /api/v1/products/:id` - Dynamic rendering based on category |
| **Cart Sync** | `PATCH /api/v1/cart/...` - Syncs local UI state with PostgreSQL |
| **Checkout** | `POST /api/v1/order` - Requires Bearer Token Authorization |

---