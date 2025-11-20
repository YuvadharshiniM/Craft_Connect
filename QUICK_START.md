# 🚀 Quick Start Guide - Craft Connect

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)
- npm or yarn

---

## 🏃 Quick Start (2 Commands)

### Option 1: Run Both Servers Together
```bash
# From the root directory
npm install
npm run dev
```

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend-react
npm install
npm start
```

---

## 🌐 Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## 🔐 Test Accounts

### Admin Account (Pre-created)
- **Username**: `admin_123`
- **Password**: `12345`
- **Role**: Admin

### Create Your Own Accounts
Use the signup page to create:
- **Customer** accounts (for shopping)
- **Seller** accounts (for selling products)
- **Admin** accounts (for platform management)

---

## ✅ Verify Everything Works

### 1. Backend Health Check
Open http://localhost:5000 in your browser
- Should see the login page or a response

### 2. Frontend Health Check
Open http://localhost:3000
- Should redirect to login page

### 3. Test Admin Login
1. Go to http://localhost:3000/login
2. Enter admin credentials
3. Select "Admin" role
4. Click Login
5. Should see admin dashboard with navigation

### 4. Test Signup
1. Go to http://localhost:3000/signup
2. Create a new customer account
3. Should automatically log in
4. Should see customer dashboard

---

## 🎯 Features to Test

### Customer Features
- ✅ Browse products
- ✅ Search products
- ✅ Add to cart
- ✅ Place orders
- ✅ View order history

### Seller Features
- ✅ Add new products
- ✅ View own products
- ✅ Edit product details
- ✅ Track orders received

### Admin Features
- ✅ View all users
- ✅ Monitor activities
- ✅ Track platform operations

---

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check if MongoDB is running
# Windows: Check Services
# Mac/Linux: sudo systemctl status mongod

# Clear node_modules and reinstall
cd backend
rm -rf node_modules
npm install
npm start
```

### Frontend Won't Start
```bash
# Clear node_modules and reinstall
cd frontend-react
rm -rf node_modules
npm install
npm start
```

### Port Already in Use
```bash
# Backend (Port 5000)
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000

# Frontend (Port 3000)
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -i :3000
```

### MongoDB Connection Error
- Ensure MongoDB is running on `mongodb://127.0.0.1:27017`
- Check if the database `mydb` exists
- Verify MongoDB service is active

### Login Not Working
- Clear browser localStorage
- Check browser console for errors
- Verify backend is running
- Check network tab for API responses

---

## 📂 Project Structure

```
fullstack/
├── backend/                 # Node.js + Express backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── data/               # MongoDB data files
│   └── server.js           # Backend entry point
├── frontend-react/         # React.js frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Frontend entry point
│   └── package.json
├── FIXES_APPLIED.md        # Detailed fixes documentation
├── QUICK_START.md          # This file
└── README.md               # Full project documentation
```

---

## 🔄 Development Workflow

### Making Changes

**Backend Changes:**
1. Edit files in `backend/`
2. Server auto-restarts (if using nodemon)
3. Test API endpoints

**Frontend Changes:**
1. Edit files in `frontend-react/src/`
2. React hot-reloads automatically
3. Check browser for updates

### Adding New Features

**New API Endpoint:**
1. Create route in `backend/routes/`
2. Add to `server.js`
3. Test with Postman or frontend

**New React Component:**
1. Create in `frontend-react/src/components/`
2. Import in `App.js`
3. Add route if needed

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/all-users` - Get all users (admin only)

### Products
- `GET /products` - Get all products
- `POST /products` - Create product
- `PUT /products/:id` - Update product

### Orders
- `GET /orders` - Get orders (filtered by role)
- `POST /orders` - Create order

### Activities
- `GET /activities` - Get recent activities

---

## 💡 Tips

1. **Always start backend before frontend**
2. **Keep MongoDB running**
3. **Check browser console for errors**
4. **Use React DevTools for debugging**
5. **Check backend terminal for API logs**

---

## 🎉 Success!

If you can:
- ✅ Login as admin
- ✅ See the navbar with your username
- ✅ Navigate between pages
- ✅ Create and view products/orders

**Your application is working perfectly!**

---

## 📞 Need Help?

1. Check `FIXES_APPLIED.md` for detailed fix information
2. Check `README.md` for full documentation
3. Review browser console and backend logs
4. Clear cache and localStorage
5. Restart both servers

---

**Happy Coding! 🚀**
