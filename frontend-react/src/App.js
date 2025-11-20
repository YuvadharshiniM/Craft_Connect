import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Components
import Login from './components/Login';
import Signup from './components/Signup';
import ProductsPage from './components/customer/ProductsPage';
import CartPage from './components/customer/CartPage';
import OrdersPage from './components/customer/OrdersPage';
import HomePage from './components/customer/HomePage';
import SellerAddPage from './components/seller/AddPage';
import SellerProductsPage from './components/seller/ProductsPage';
import AdminUsersPage from './components/admin/UsersPage';
import AdminActivitiesPage from './components/admin/ActivitiesPage';
import ProductsStatsPage from './components/admin/ProductsStatsPage';
import Navbar from './components/Navbar';

// API base URL
axios.defaults.baseURL = 'http://localhost:5000';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');
    const userRole = localStorage.getItem('userRole');
    
    if (userEmail && userRole) {
      setUser({ 
        email: userEmail, 
        name: userName || userEmail,
        role: userRole 
      });
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('userEmail', userData.email);
    localStorage.setItem('userName', userData.name || userData.email);
    localStorage.setItem('userRole', userData.role);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
  };

  if (loading) {
    return <div className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }

  return (
    <Router>
      <div className="App">
        {user && <Navbar user={user} onLogout={logout} />}
        
        <div className="container-fluid" style={{paddingTop: user ? '70px' : '0'}}>
          <Routes>
            <Route path="/login" element={
              !user ? <Login onLogin={login} /> : <Navigate to="/" />
            } />
            <Route path="/signup" element={
              !user ? <Signup onSignup={login} /> : <Navigate to="/" />
            } />
            <Route path="/" element={user ? <Navigate to="/home" /> : <Navigate to="/login" />} />
            {user && user.role === 'customer' && (
              <>
                <Route path="/home" element={<HomePage user={user} />} />
                <Route path="/products" element={<ProductsPage user={user} />} />
                <Route path="/cart" element={<CartPage user={user} />} />
                <Route path="/orders" element={<OrdersPage user={user} />} />
              </>
            )}
            {user && user.role === 'seller' && (
              <>
                <Route path="/home" element={<HomePage user={user} />} />
                <Route path="/seller/add" element={<SellerAddPage user={user} />} />
                <Route path="/seller/products" element={<SellerProductsPage user={user} />} />
              </>
            )}
            {user && user.role === 'admin' && (
              <>
                <Route path="/home" element={<HomePage user={user} />} />
                <Route path="/admin/users" element={<AdminUsersPage user={user} />} />
                <Route path="/admin/activities" element={<AdminActivitiesPage user={user} />} />
                <Route path="/admin/products-stats" element={<ProductsStatsPage />} />
              </>
            )}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
