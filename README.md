# Craft Connect - MERN Stack E-commerce Platform

## 🚀 Project Overview

**Craft Connect** is a full-stack e-commerce platform built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). The platform connects local artisans with customers, allowing them to sell handmade crafts and unique products.

## 📋 Features

### 🔐 Authentication & Authorization
- **Multi-role system**: Customer, Seller, and Admin roles
- **Secure login/signup** with password hashing
- **Session management** with localStorage
- **Role-based access control**

### 👥 User Roles

#### Customer
- Browse products by category
- Search and filter products
- Add items to cart
- Place orders with delivery details
- View order history with delivery tracking
- Auto-fill delivery information for returning customers

#### Seller
- Create and manage product listings
- Edit product details (name, price, description, category, image)
- View total orders received
- Track product performance

#### Admin
- Monitor all user activities
- View recent system activities
- Track orders and deliveries
- Oversee platform operations

### 🛍️ Product Management
- **Product CRUD operations**
- **Category-based organization**
- **Image support** for products
- **Search and filtering** capabilities
- **Real-time updates**

### 📦 Order System
- **Shopping cart functionality**
- **Order placement** with delivery details
- **Order tracking** and status updates
- **Delivery address management**
- **Contact information collection**

### 📊 Activity Logging
- **Comprehensive activity tracking**
- **User action logging** (login, signup, product creation, orders)
- **Admin activity monitoring**
- **Audit trail** for all operations

## 🛠️ Technology Stack

### Backend (Node.js + Express.js)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: bcryptjs for password hashing
- **CORS**: Cross-origin resource sharing enabled

### Frontend (React.js)
- **Framework**: React.js 18
- **Routing**: React Router DOM
- **Styling**: Bootstrap 5 + Custom CSS
- **HTTP Client**: Axios
- **Icons**: Font Awesome
- **State Management**: React Hooks (useState, useEffect)

### Database (MongoDB)
- **Models**: User, Product, Order, Activity
- **Relationships**: Referenced documents
- **Indexing**: Optimized for performance
- **Data Validation**: Mongoose schemas

## 📁 Project Structure

```
fullstack/
├── backend/                 # Node.js + Express backend
│   ├── models/             # MongoDB schemas
│   │   ├── user.js
│   │   ├── product.js
│   │   ├── order.js
│   │   └── activity.js
│   ├── routes/             # API endpoints
│   │   ├── auth.js
│   │   ├── product.js
│   │   ├── orders.js
│   │   └── activities.js
│   ├── data/               # MongoDB data files
│   ├── package.json
│   └── server.js
├── frontend-react/          # React.js frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── Navbar.js
│   │   │   ├── CustomerDashboard.js
│   │   │   ├── SellerDashboard.js
│   │   │   └── AdminDashboard.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── frontend/               # Original HTML/CSS/JS (legacy)
├── package.json           # Root package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fullstack
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend-react
   npm install
   ```

4. **Install root dependencies**
   ```bash
   cd ..
   npm install
   ```

### Running the Application

#### Option 1: Run Both Servers Separately

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   Backend will run on: `http://localhost:5000`

2. **Start the React frontend** (in a new terminal)
   ```bash
   cd frontend-react
   npm start
   ```
   Frontend will run on: `http://localhost:3000`

#### Option 2: Run Both Servers Together

```bash
npm run dev
```

This will start both backend and frontend servers concurrently.

### Database Setup

1. **MongoDB Connection**: The app automatically connects to MongoDB
2. **Data Persistence**: All data is stored in the `backend/data/` directory
3. **Initial Setup**: No additional database setup required

## 🔧 API Endpoints

### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration

### Products
- `GET /products` - Get all products
- `POST /products` - Create new product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### Orders
- `GET /orders` - Get orders (filtered by user role)
- `POST /orders` - Create new order

### Activities
- `GET /activities` - Get recent activities (admin only)

## 🎨 UI/UX Features

### Design System
- **Modern gradient backgrounds**
- **Responsive design** (mobile-first)
- **Smooth animations** and transitions
- **Bootstrap 5** components
- **Custom CSS** for enhanced styling

### User Experience
- **Intuitive navigation**
- **Real-time feedback**
- **Loading states**
- **Error handling**
- **Toast notifications**

## 🔒 Security Features

- **Password hashing** with bcryptjs
- **Input validation** and sanitization
- **CORS configuration**
- **Role-based access control**
- **Secure API endpoints**

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🚀 Deployment

### Backend Deployment
- Deploy to platforms like Heroku, Railway, or DigitalOcean
- Set environment variables for MongoDB connection
- Configure CORS for production domain

### Frontend Deployment
- Build the React app: `npm run build`
- Deploy to platforms like Vercel, Netlify, or GitHub Pages
- Update API base URL for production

## 🔄 Migration from HTML/CSS/JS to React

### What Was Converted
- **Authentication system** - Login/Signup forms
- **Navigation** - Responsive navbar with user dropdown
- **Routing** - Client-side routing with React Router
- **State management** - React hooks for local state
- **API integration** - Axios for HTTP requests
- **Styling** - Bootstrap + custom CSS maintained

### Benefits of React Conversion
- **Component reusability**
- **Better state management**
- **Improved performance**
- **Easier maintenance**
- **Modern development experience**
- **Better code organization**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name** - Full Stack Developer

## 🙏 Acknowledgments

- **Bootstrap** for UI components
- **Font Awesome** for icons
- **MongoDB** for database
- **React** team for the amazing framework

---

**Note**: This project successfully demonstrates the conversion from a traditional HTML/CSS/JavaScript application to a modern MERN stack application while maintaining all original functionality and improving the overall development experience.
