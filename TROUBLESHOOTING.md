# 🔧 Troubleshooting Guide

## Common Issues and Solutions

---

## ❌ Issue 1: "Server error" on Signup

### Symptoms:
- Signup form shows "Server error" message
- Cannot create new accounts
- Backend console shows module import errors

### Root Cause:
Model file `product.js` is lowercase, but routes were importing `Product` (uppercase). On case-sensitive systems (Linux, some Windows configs), this causes module not found errors.

### Solution: ✅ FIXED
Changed all imports from:
```javascript
const Product = require("../models/Product");
```
To:
```javascript
const Product = require("../models/product");
```

### Verify Fix:
1. Restart backend server
2. Try signing up with a new account
3. Should successfully create account and log in

---

## ❌ Issue 2: Admin Login Not Working

### Symptoms:
- Cannot login as admin with `admin_123` / `12345`
- "User not found" or "Invalid credentials" error
- Admin user doesn't exist in database

### Root Cause:
Admin user creation code had circular dependency issue and ran before MongoDB connection was ready.

### Solution: ✅ FIXED
Refactored User model to:
1. Export model first
2. Use `setImmediate()` to defer admin creation
3. Wait for MongoDB connection before creating admin

### Verify Fix:
1. Stop backend server
2. Delete the `users` collection in MongoDB (optional - to test fresh creation)
3. Restart backend server
4. Check console for "✅ Admin user 'admin_123' created."
5. Try logging in with admin credentials

### Manual Admin Creation (if needed):
```bash
cd backend
node -e "
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
mongoose.connect('mongodb://127.0.0.1:27017/mydb').then(async () => {
  const User = require('./models/User');
  const hash = bcrypt.hashSync('12345', 10);
  await User.create({ name: 'admin_123', password: hash, role: 'admin' });
  console.log('Admin created!');
  process.exit(0);
});
"
```

---

## ❌ Issue 3: Seller Products Not Showing

### Symptoms:
- Seller adds products but they don't appear in "My Products"
- Products page is empty for seller

### Root Cause:
Products are filtered by `seller` field which must match the logged-in user's email/name.

### Solution:
Products are correctly filtered by `user.email` in the frontend. Ensure:
1. User is logged in as seller
2. Products were created by THIS seller
3. The `seller` field in database matches the username

### Verify:
```javascript
// Check in MongoDB
db.products.find({ seller: "yourusername" })
```

### Debug Steps:
1. Open browser DevTools → Network tab
2. Go to "My Products" page
3. Check the request: `GET /products?seller=yourusername`
4. Verify response contains your products

---

## ❌ Issue 4: Customer Orders Not Showing

### Symptoms:
- Customer places order but it doesn't appear in "My Orders"
- Orders page is empty

### Root Cause:
Orders are filtered by `customerEmail` which must match the logged-in user's email/name.

### Solution:
Orders are correctly filtered by `user.email`. Ensure:
1. User is logged in as customer
2. Orders were placed by THIS customer
3. The `customerEmail` field matches the username

### Verify:
```javascript
// Check in MongoDB
db.orders.find({ customerEmail: "yourusername" })
```

### Debug Steps:
1. Place a test order
2. Check browser DevTools → Network tab
3. Verify POST to `/orders` succeeded
4. Check GET `/orders?customer=yourusername` returns the order

---

## 🔍 General Debugging Steps

### 1. Check Backend Server
```bash
cd backend
npm start
```

**Expected output:**
```
✅ MongoDB Connected
✅ Admin user 'admin_123' created.
🚀 Server running on port 5000
```

### 2. Check Frontend Server
```bash
cd frontend-react
npm start
```

**Expected output:**
```
Compiled successfully!
Local: http://localhost:3000
```

### 3. Test MongoDB Connection
```bash
cd backend
node testConnection.js
```

**Expected output:**
```
✅ MongoDB Connected Successfully!
📂 Collections in database:
  - users
  - products
  - orders
  - activities
👥 Users in database: X
✅ Admin user exists: admin_123 - Role: admin
```

### 4. Check Browser Console
1. Open DevTools (F12)
2. Go to Console tab
3. Look for errors (red messages)
4. Common errors:
   - Network errors → Backend not running
   - CORS errors → Backend CORS misconfigured
   - 404 errors → Wrong API endpoint

### 5. Check Network Tab
1. Open DevTools → Network tab
2. Perform action (login, signup, etc.)
3. Check API requests:
   - Status 200/201 = Success
   - Status 400 = Bad request (check request body)
   - Status 404 = Endpoint not found
   - Status 500 = Server error (check backend console)

---

## 🗄️ Database Issues

### MongoDB Not Running
**Windows:**
```bash
# Check if MongoDB service is running
services.msc
# Look for "MongoDB" service and start it
```

**Mac/Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod
# Or
brew services start mongodb-community
```

### Clear Database (Fresh Start)
```bash
# Connect to MongoDB
mongosh
# Switch to database
use mydb
# Drop all collections
db.dropDatabase()
# Exit
exit
```

Then restart backend to recreate admin user.

### View Database Contents
```bash
# Connect to MongoDB
mongosh
# Switch to database
use mydb
# View all users
db.users.find().pretty()
# View all products
db.products.find().pretty()
# View all orders
db.orders.find().pretty()
```

---

## 🔄 Reset Everything

### Complete Reset (Nuclear Option)
```bash
# 1. Stop both servers (Ctrl+C)

# 2. Clear MongoDB
mongosh
use mydb
db.dropDatabase()
exit

# 3. Clear node_modules
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend-react
rm -rf node_modules package-lock.json
npm install

# 4. Clear browser data
# In browser: DevTools → Application → Clear storage

# 5. Restart servers
cd backend
npm start

# In new terminal
cd frontend-react
npm start
```

---

## 📞 Still Having Issues?

### Checklist:
- [ ] MongoDB is running
- [ ] Backend server is running on port 5000
- [ ] Frontend server is running on port 3000
- [ ] No errors in backend console
- [ ] No errors in browser console
- [ ] Admin user exists in database
- [ ] Browser localStorage is clear

### Get Help:
1. Check backend console for error messages
2. Check browser console for error messages
3. Check Network tab for failed requests
4. Run `node testConnection.js` to verify database
5. Check `FIXES_APPLIED.md` for detailed fix information

---

## ✅ Success Indicators

### Backend Working:
- ✅ "MongoDB Connected" message
- ✅ "Admin user created" or "already exists" message
- ✅ "Server running on port 5000" message
- ✅ No error messages in console

### Frontend Working:
- ✅ Login page loads
- ✅ Can signup new users
- ✅ Can login with admin credentials
- ✅ Navbar shows username
- ✅ Dashboard loads for each role

### Database Working:
- ✅ `testConnection.js` runs without errors
- ✅ Collections exist (users, products, orders, activities)
- ✅ Admin user exists
- ✅ Can create/read data

---

**If all indicators are ✅, your application is working perfectly!** 🎉
