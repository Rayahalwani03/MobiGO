# MongoDB Setup Guide for MobiGo

## Option 1: MongoDB Atlas (Cloud - Recommended) 🌟

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account (or sign in if you have one)

### Step 2: Create a Free Cluster
1. After logging in, click "Build a Database"
2. Choose "FREE" (M0) tier
3. Select a cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region closest to you
5. Give your cluster a name (e.g., "MobiGo-Cluster")
6. Click "Create"

### Step 3: Create Database User
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter a username (e.g., `mobigouser`)
5. Enter a strong password (save this!)
6. Under "Database User Privileges", select "Atlas admin" or "Read and write to any database"
7. Click "Add User"

### Step 4: Whitelist Your IP Address
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development) or add your current IP
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
5. Replace `<password>` with your database user password
6. Replace `<database>` with `mobigo` (or keep it as is)

### Step 6: Update .env File
Update your `mobigo-backend/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb+srv://mobigouser:YOUR_PASSWORD@mobigo-cluster.xxxxx.mongodb.net/mobigo?retryWrites=true&w=majority
JWT_SECRET=mobigo_super_secret_jwt_key_2023_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**Important:** Replace `YOUR_PASSWORD` with your actual database user password!

---

## Option 2: Local MongoDB Installation

### For macOS (using Homebrew):
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Or run manually
mongod --config /usr/local/etc/mongod.conf
```

### For macOS (without Homebrew):
1. Download MongoDB Community Server from: https://www.mongodb.com/try/download/community
2. Follow installation instructions
3. Start MongoDB service

### Update .env File:
```env
MONGODB_URI=mongodb://localhost:27017/mobigo
```

---

## Verify Connection

After setting up MongoDB, restart your backend server:

```bash
cd mobigo-backend
npm run dev
```

You should see:
```
Connected to MongoDB
Server running on port 5000
```

If you see connection errors, check:
1. MongoDB Atlas: Ensure IP is whitelisted and password is correct
2. Local MongoDB: Ensure MongoDB service is running

---

## Quick MongoDB Atlas Setup (Step-by-Step)

1. **Sign up**: https://www.mongodb.com/cloud/atlas/register
2. **Create cluster**: Click "Build a Database" → Choose FREE tier
3. **Create user**: Database Access → Add User → Save username/password
4. **Whitelist IP**: Network Access → Add IP → Allow from anywhere (for dev)
5. **Get connection**: Database → Connect → Connect your application → Copy string
6. **Update .env**: Paste connection string, replace password and database name

---

## Need Help?

- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/
- MongoDB Local Installation: https://docs.mongodb.com/manual/installation/
