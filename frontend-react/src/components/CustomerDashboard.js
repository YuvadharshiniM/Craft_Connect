import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const CustomerDashboard = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState(localStorage.getItem('customerAddress:'+user.email) || '');
  const [phone, setPhone] = useState(localStorage.getItem('customerPhone:'+user.email) || '');
  const [placing, setPlacing] = useState(false);
  const [orders, setOrders] = useState([]);

  const cartKey = useMemo(() => `cart:${user.email}`, [user.email]);

  useEffect(() => {
    // load cart from localStorage
    try { setCart(JSON.parse(localStorage.getItem(cartKey) || '[]')); } catch { setCart([]); }
  }, [cartKey]);

  useEffect(() => {
    const load = async () => {
      setLoading(true); setError('');
      try {
        const res = await axios.get('/products');
        const data = Array.isArray(res.data) ? res.data : (res.data && res.data.products) ? res.data.products : [];
        setProducts(data);
      } catch (e) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const res = await axios.get('/orders', { params: { customer: user.email } });
        setOrders(Array.isArray(res.data) ? res.data : []);
      } catch {}
    };
    loadOrders();
  }, [user.email]);

  function saveCart(next) {
    setCart(next);
    localStorage.setItem(cartKey, JSON.stringify(next));
  }

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return products.filter(p => (`${p.name} ${p.description} ${p.category} ${p.seller}`).toLowerCase().includes(q));
  }, [products, query]);

  function addToCart(prod) {
    const existing = cart.find(c => c.id === prod._id);
    if (existing) {
      saveCart(cart.map(c => c.id === prod._id ? { ...c, qty: (c.qty||1)+1 } : c));
    } else {
      saveCart([...cart, { id: prod._id, name: prod.name, price: prod.price||0, image: prod.image||'', qty: 1 }]);
    }
  }

  const total = cart.reduce((s,it)=> s + (it.price||0)*(it.qty||1), 0);

  async function placeOrder() {
    if (!cart.length) return alert('Cart is empty');
    if (!address || !phone) return alert('Enter delivery address and phone');
    setPlacing(true);
    try {
      const items = cart.map(it => ({ productId: it.id, qty: it.qty }));
      const res = await axios.post('/orders', { customerEmail: user.email, items, deliveryAddress: address, contactPhone: phone });
      if (res.status >= 200 && res.status < 300) {
        localStorage.setItem('customerAddress:'+user.email, address);
        localStorage.setItem('customerPhone:'+user.email, phone);
        saveCart([]);
        // refresh orders
        try { const r = await axios.get('/orders', { params: { customer: user.email } }); setOrders(Array.isArray(r.data)? r.data: []);} catch {}
        alert('Order placed successfully');
      } else {
        alert(res.data?.message || 'Failed to place order');
      }
    } catch (e) {
      alert(e?.response?.data?.message || 'Network error while placing order');
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Welcome, {user.name || user.email}</h4>
        <div className="input-group" style={{maxWidth: 320}}>
          <span className="input-group-text bg-white border-end-0"><i className="fas fa-search text-muted"/></span>
          <input className="form-control border-start-0" placeholder="Search products" value={query} onChange={e=>setQuery(e.target.value)} />
        </div>
      </div>

      {loading && <div className="text-muted">Loading products...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3">
        {filtered.map(p => (
          <div key={p._id} className="col-md-3">
            <div className="card product-card h-100">
              <img src={p.image||'https://via.placeholder.com/400x300'} alt={p.name} className="card-img-top" style={{height:200, objectFit:'cover'}} />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title mb-1">{p.name}</h6>
                <p className="text-muted small mb-2">{p.category}</p>
                <p className="card-text small text-truncate mb-2">{p.description}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <div className="fw-semibold">₹{String(p.price||0)}</div>
                  <button className="btn btn-sm btn-outline-primary" onClick={()=>addToCart(p)}>Add</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-4"/>
      <h5>Your Cart</h5>
      {!cart.length && <div className="text-muted">Cart is empty</div>}
      {!!cart.length && (
        <div className="card mb-3"><div className="card-body">
          {cart.map((it, idx) => (
            <div key={it.id} className="d-flex align-items-center border-bottom py-2">
              <img src={it.image||'https://via.placeholder.com/80'} width={80} height={60} className="me-3 rounded" alt="" />
              <div className="flex-grow-1">
                <div className="fw-semibold">{it.name}</div>
                <div className="small text-muted">₹{it.price} • qty:
                  <button className="btn btn-sm btn-outline-secondary ms-2" onClick={()=>{ const c=[...cart]; c[idx].qty=(c[idx].qty||1)-1; if (c[idx].qty<=0) c.splice(idx,1); saveCart(c); }}>-</button>
                  <span className="mx-2">{it.qty}</span>
                  <button className="btn btn-sm btn-outline-secondary" onClick={()=>{ const c=[...cart]; c[idx].qty=(c[idx].qty||1)+1; saveCart(c); }}>+</button>
                </div>
              </div>
              <div className="text-end"><div className="fw-semibold">₹{(it.price||0)*(it.qty||1)}</div></div>
            </div>
          ))}
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="fw-semibold">Total: ₹{total.toFixed(2)}</div>
            <button className="btn btn-outline-secondary btn-sm" onClick={()=>saveCart([])}>Clear Cart</button>
          </div>
        </div></div>
      )}

      <div className="row g-3 mb-3">
        <div className="col-md-8">
          <label className="form-label">Delivery Address</label>
          <textarea className="form-control" rows={2} value={address} onChange={e=>setAddress(e.target.value)} placeholder="House, Street, City, Pincode"/>
        </div>
        <div className="col-md-4">
          <label className="form-label">Contact Phone</label>
          <input className="form-control" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="10-digit phone"/>
        </div>
      </div>

      <div className="d-flex justify-content-end">
        <button className="btn btn-primary" disabled={placing || !cart.length} onClick={placeOrder}>
          {placing ? 'Placing...' : 'Place Order'}
        </button>
      </div>

      <hr className="my-4"/>
      <h5>Your Orders</h5>
      {!orders.length && <div className="text-muted">No orders yet</div>}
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

export default CustomerDashboard;
