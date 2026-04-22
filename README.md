# 🍕 Food Ordering App

A multi-page food ordering web application built with **React 19**, featuring live API integration, cart management, and user authentication flow.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, JSX |
| Routing | React Router v7 |
| Styling | Tailwind CSS, Custom CSS |
| HTTP Client | Axios |
| Build Tool | Vite |

---

## ✨ Features

- **Multi-page routing** — Home, About, Login, Signup, Cart, and Food Detail pages using React Router v7
- **Live REST API integration** — Food data fetched dynamically using Axios with shimmer/skeleton loading UI
- **Authentication flow** — Login/Signup pages with localStorage-based session persistence; navbar conditionally renders based on auth state
- **Global cart management** — Context API used to manage cart state across the entire app
- **Food detail view** — Individual food item pages with dynamic routing (`/food/:id`)
- **Responsive design** — Built with Tailwind CSS for a clean, mobile-friendly UI


---

## 🛠️ Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation


# Clone the repository
git clone https://github.com/your-username/food-ordering-app.git

# Navigate to project folder
cd food-ordering-app

# Install dependencies
npm install

# Start the development server
npm run dev

---

## 🔑 Key Concepts Demonstrated

- **React Router v7** — Client-side routing with dynamic and nested routes
- **Context API** — Global state management for cart without Redux
- **Axios** — REST API calls with async/await
- **localStorage** — Session persistence for auth state
- **Conditional rendering** — Auth-aware UI components
- **Shimmer/Skeleton UI** — Better UX during data fetching

---
