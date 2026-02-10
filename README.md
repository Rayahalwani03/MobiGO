# MobiGo - E-Commerce Mobile Phone Store

A complete full-stack e-commerce application for selling mobile phones, built with the MERN stack.

## Features

- **User Authentication**: Sign up, sign in, and JWT-based authentication with http-only cookies
- **Product Management**: Browse, search, filter, and view detailed product information
- **Shopping Cart**: Add, update, and remove items with persistent cart
- **Order Management**: Place orders, track order status, and view order history
- **Reviews & Ratings**: Users can review and rate products
- **Admin Dashboard**: Complete admin panel for managing products, orders, and users
- **Responsive Design**: Mobile-first responsive design with dark mode support
- **Modern UI**: Built with Tailwind CSS and Flowbite React components

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- JWT authentication with http-only cookies
- bcryptjs for password hashing
- cookie-parser
- dotenv

### Frontend
- React 18.3.1
- Vite 6.0.5
- React Router DOM 7.1.5
- Redux Toolkit 2.5.1 + Redux Persist 6.0.0
- React Redux 9.2.0
- Tailwind CSS 3.4.17
- Flowbite React 0.10.2
- React Icons 5.4.0
- Recharts for admin dashboard
- Moment.js for date formatting
- Firebase Storage (for image uploads)

## Project Structure

```
MobiGO/
├── mobigo-backend/
│   ├── api/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── index.js
│   ├── package.json
│   └── .env.example
│
└── mobigo-client/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── redux/
    │   ├── utils/
    │   ├── hooks/
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── .env.example
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd mobigo-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `mobigo-backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mobigo
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

4. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd mobigo-client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `mobigo-client` directory:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/me` - Update current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/featured` - Get featured products
- `GET /api/products/latest` - Get latest products
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get user orders (or all orders for admin)
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Reviews
- `GET /api/reviews/:productId` - Get product reviews
- `POST /api/reviews/:productId` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Users (Admin only)
- `GET /api/users` - Get all users

## Database Models

### User
- username, email, password
- profilePicture
- role (admin/user)
- shippingAddress
- phoneNumber
- timestamps

### Product
- name, description, price
- images (array)
- brand, model
- specifications (object)
- stock, category
- ratings, reviews
- timestamps

### Order
- userId
- products (array)
- totalAmount
- shippingAddress
- paymentMethod
- orderStatus
- timestamps

### Cart
- userId
- products (array)
- timestamps

## Usage

1. Start MongoDB (if running locally)
2. Start the backend server (`npm run dev` in `mobigo-backend`)
3. Start the frontend server (`npm run dev` in `mobigo-client`)
4. Open `http://localhost:5173` in your browser
5. Create an account or sign in
6. Browse products and start shopping!

## Admin Access

To create an admin user, you can either:
1. Manually update the user role in MongoDB to 'admin'
2. Or modify the signup controller to set the first user as admin

## Production Build

### Backend
```bash
cd mobigo-backend
npm start
```

### Frontend
```bash
cd mobigo-client
npm run build
npm run preview
```

## License

This project is open source and available under the MIT License.
