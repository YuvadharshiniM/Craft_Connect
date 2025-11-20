import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrdersPage = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await axios.get('/orders', { params: { customer: user.email } });
        setOrders(Array.isArray(res.data) ? res.data : []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user.email]);

  return (
    <div className="container py-3">
      <h4 className="mb-3">Your Orders</h4>
      {loading && <div className="text-muted">Loading...</div>}
      {!loading && !orders.length && <div className="text-muted">No orders yet</div>}
      <div className="row g-3">
        {orders.map(o => (
          <div key={o._id} className="col-md-6">
            <div className="card"><div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <div className="fw-semibold">Order {o._id}</div>
                  <div className="small text-muted">{new Date(o.createdAt).toLocaleString()}</div>
                </div>
                <div className="text-end">
                  <div className="fw-semibold">₹{o.total||0}</div>
                  <div className="small text-muted">Delivery: {o.deliveryDate ? new Date(o.deliveryDate).toLocaleDateString() : '-'}</div>
                </div>
              </div>
              <div className="mt-2">
                {(o.items||[]).map((it, i) => (
                  <div key={i} className="d-flex justify-content-between align-items-center small mb-1">
                    <div className="d-flex align-items-center">
                      <img src={it.image||'https://via.placeholder.com/48'} className="me-2" width={48} height={36} alt=""/>
                      <div>{it.name} x {it.qty}</div>
                    </div>
                    <div>₹{(it.price||0)*(it.qty||1)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-2 small text-muted">Ship to: {o.deliveryAddress||''}</div>
              <div className="small text-muted">Contact: {o.contactPhone||''}</div>
            </div></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
