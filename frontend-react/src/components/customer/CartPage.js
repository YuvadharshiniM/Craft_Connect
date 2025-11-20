import React, { useMemo, useState } from 'react';
import axios from 'axios';

const CartPage = ({ user }) => {
  const cartKey = `cart:${user.email}`;
  function getCart() { try { return JSON.parse(localStorage.getItem(cartKey) || '[]'); } catch { return []; } }
  function saveCart(next) { localStorage.setItem(cartKey, JSON.stringify(next)); setItems(next); }

  const [items, setItems] = useState(getCart());
  const [address, setAddress] = useState(localStorage.getItem('customerAddress:'+user.email) || '');
  const [phone, setPhone] = useState(localStorage.getItem('customerPhone:'+user.email) || '');
  const [placing, setPlacing] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [wishlistItems, setWishlistItems] = useState([]);

  const total = useMemo(()=> items.reduce((s,it)=> s + (it.price||0)*(it.qty||1), 0), [items]);

  async function placeOrder() {
    if (!items.length) return alert('Cart is empty');
    if (!address || !phone) return alert('Enter delivery address and phone');
    setPlacing(true);
    try {
      const payload = { customerEmail: user.email, items: items.map(it=>({ productId: it.id, qty: it.qty })), deliveryAddress: address, contactPhone: phone };
      const res = await axios.post('/orders', payload);
      if (res.status >= 200 && res.status < 300) {
        localStorage.setItem('customerAddress:'+user.email, address);
        localStorage.setItem('customerPhone:'+user.email, phone);
        saveCart([]);
        alert('Order placed successfully');
      } else {
        alert(res.data?.message || 'Failed to place order');
      }
    } catch (e) {
      alert(e?.response?.data?.message || 'Network error');
    } finally {
      setPlacing(false);
    }
  }

  function loadWishlist(){
    try{
      const wl = JSON.parse(localStorage.getItem(`wishlist:${user.email}`) || '[]');
      if(!wl.length){ setWishlistItems([]); return; }
      axios.get('/products').then(res=>{
        const data = Array.isArray(res.data) ? res.data : (res.data && res.data.products) ? res.data.products : [];
        const items = data.filter(p=> wl.includes(p._id));
        setWishlistItems(items);
      }).catch(()=> setWishlistItems([]));
    }catch(e){ setWishlistItems([]); }
  }

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Your Cart</h4>
        <div>
          <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>{ setShowWishlist(s=>!s); if(!showWishlist) loadWishlist(); }}>{showWishlist ? 'Hide Wishlist' : 'Show Wishlist'}</button>
        </div>
      </div>
      {!items.length && !showWishlist && <div className="text-muted">Cart is empty</div>}
      {showWishlist && (
        <div className="card mb-3"><div className="card-body">
          <h6 className="mb-2">Your Wishlist</h6>
          {!wishlistItems.length && <div className="text-muted">No items in wishlist</div>}
          {wishlistItems.map((p, idx) => (
            <div key={p._id} className="d-flex align-items-center border-bottom py-2">
              <img src={p.image||'https://via.placeholder.com/80'} width={80} height={60} className="me-3 rounded" alt="" />
              <div className="flex-grow-1">
                <div className="fw-semibold">{p.name}</div>
                <div className="small text-muted">₹{p.price}</div>
              </div>
              <div className="text-end"><button className="btn btn-sm btn-primary" onClick={()=>{ const c=getCart(); c.push({ id: p._id, name: p.name, price: p.price, image: p.image, qty:1 }); saveCart(c); }}>Add to cart</button></div>
            </div>
          ))}
        </div></div>
      )}
      {!!items.length && (
        <div className="card mb-3"><div className="card-body">
          {items.map((it, idx) => (
            <div key={it.id} className="d-flex align-items-center border-bottom py-2">
              <img src={it.image||'https://via.placeholder.com/80'} width={80} height={60} className="me-3 rounded" alt="" />
              <div className="flex-grow-1">
                <div className="fw-semibold">{it.name}</div>
                <div className="small text-muted">₹{it.price} • qty:
                  <button className="btn btn-sm btn-outline-secondary ms-2" onClick={()=>{ const c=[...items]; c[idx].qty=(c[idx].qty||1)-1; if (c[idx].qty<=0) c.splice(idx,1); saveCart(c); }}>-</button>
                  <span className="mx-2">{it.qty}</span>
                  <button className="btn btn-sm btn-outline-secondary" onClick={()=>{ const c=[...items]; c[idx].qty=(c[idx].qty||1)+1; saveCart(c); }}>+</button>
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
        <button className="btn btn-primary" disabled={placing || !items.length} onClick={placeOrder}>
          {placing ? 'Placing...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
};

export default CartPage;
