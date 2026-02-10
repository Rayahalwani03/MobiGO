# MobiGo Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd mobigo-backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mobigo
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd mobigo-client
npm install
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

Start frontend:
```bash
npm run dev
```

### 3. MongoDB Setup

Make sure MongoDB is running locally or use MongoDB Atlas.

For local MongoDB:
```bash
mongod
```

### 4. Create Admin User

To create an admin user, you can:

1. Sign up normally through the frontend
2. Then update the user role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Or modify the signup controller to automatically set the first user as admin.

## Features Implemented

✅ User Authentication (Sign up, Sign in, Sign out)
✅ Product Browsing (List, Search, Filter, Sort)
✅ Product Details with Reviews
✅ Shopping Cart (Add, Update, Remove)
✅ Checkout Process
✅ Order Management
✅ User Profile
✅ Admin Dashboard with Statistics
✅ Admin Product Management (CRUD)
✅ Admin Order Management
✅ Admin User Management
✅ Dark Mode Support
✅ Responsive Design

## Notes

- Firebase Storage is configured but image upload functionality needs to be implemented in the admin product form
- Payment integration is not implemented (currently supports cash on delivery, credit/debit card selection)
- OAuth (Google/Facebook) authentication is not implemented yet

## Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify .env file exists and has correct values
- Check if port 5000 is available

### Frontend won't start
- Verify .env file exists
- Check if port 5173 is available
- Run `npm install` again if dependencies are missing

### CORS errors
- Make sure CLIENT_URL in backend .env matches frontend URL
- Check that backend is running before starting frontend

### Authentication issues
- Clear browser cookies
- Check that JWT_SECRET is set in backend .env
- Verify http-only cookies are enabled in browser settings
