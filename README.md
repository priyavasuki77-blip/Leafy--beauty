# BloomNest - Flower & Plant Store

BloomNest is a complete, production-ready full-stack e-commerce website for selling flowers and plants. It features a modern premium UI, real-time updates, and multi-gateway payment integration.

## Technology Stack

### Frontend
- **React.js (Vite)** - Fast and modern UI library
- **Tailwind CSS** - For styling and responsive design
- **Redux Toolkit** - Global state management
- **Framer Motion** - Smooth animations
- **Lucide React** - High-quality icons
- **Socket.IO Client** - Real-time notifications

### Backend
- **Node.js & Express** - Scalable server architecture
- **MongoDB & Mongoose** - Database and modeling
- **JWT** - Secure authentication with Refresh Tokens
- **Socket.IO** - Real-time updates for stock and orders
- **Cloudinary** - Image hosting
- **Stripe & Razorpay** - Payment gateways
- **Swagger** - API documentation

## Project Structure

```
/project-root
  /frontend - React application
    /src
      /components - Reusable UI components
      /pages - Page components
      /layouts - Layout templates
      /services - API and Redux logic
      /hooks - Custom React hooks
  /backend - Express server
    /controllers - Route handlers
    /models - Mongoose schemas
    /routes - API endpoints
    /middleware - Auth and upload logic
    /config - Third-party configurations
```

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB Atlas account (or local MongoDB)
- Cloudinary, Stripe, and Razorpay accounts for full functionality

### Installation

1. **Clone the repository**
2. **Setup Backend**
   ```bash
   cd backend
   npm install
   # Create .env file based on .env.example and fill in your credentials
   npm run dev
   ```
3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### API Documentation
Once the backend is running, visit `http://localhost:5000/api-docs` to view the Swagger API documentation.

## Features

- **Authentication:** JWT-based login for Users and Admins.
- **Admin Dashboard:** Manage products, categories, orders, and users with real-time analytics.
- **Shopping Experience:** Advanced filters, search, wishlist, and cart.
- **Payments:** Support for Stripe, Razorpay, and COD.
- **Real-time:** Live notifications for order status and stock updates.
- **PWA:** Progressive Web App support for mobile installation.

## Admin Access
Admin login is accessible at `/admin/login`. This link is hidden from the main navigation for security.

## License
MIT
