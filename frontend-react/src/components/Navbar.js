import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const getUserDisplayName = () => {
    if (user.name) {
      return user.name;
    }
    if (user.email) {
      return user.email.split('@')[0];
    }
    return 'User';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-pink fixed-top">
      <div className="container-fluid">
        <span className="navbar-brand">
          <i className="fas fa-hand-holding-heart me-2"></i>
          Craft Connect
        </span>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"><span className="navbar-toggler-icon"></span></button>
        <div className="collapse navbar-collapse" id="mainNav">
          {user?.role === 'customer' && (
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><NavLink className="nav-link" to="/home">Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/products">Products</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/cart">Cart</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/orders">Orders</NavLink></li>
            </ul>
          )}
          {user?.role === 'seller' && (
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><NavLink className="nav-link" to="/home">Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/seller/add">Add Item</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/seller/products">My Products</NavLink></li>
            </ul>
          )}
          {user?.role === 'admin' && (
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><NavLink className="nav-link" to="/home">Home</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/admin/users">Users</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/admin/activities">Activities</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/admin/products-stats">Products</NavLink></li>
            </ul>
          )}
          <div className="navbar-nav ms-auto">
            <div className="nav-item dropdown">
              <button className="nav-link dropdown-toggle" type="button" data-bs-toggle="dropdown">
                <i className="fas fa-user me-1"></i>
                {getUserDisplayName()}
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><span className="dropdown-item-text text-muted">Role: {user.role}</span></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item" onClick={onLogout}>
                  <i className="fas fa-sign-out-alt me-2"></i>Logout
                </button></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
