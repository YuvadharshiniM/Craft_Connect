import React from 'react';

const SellerDashboard = ({ user }) => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Welcome, {user.name || user.email}!</h1>
          <p>This is your seller dashboard. More features coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
