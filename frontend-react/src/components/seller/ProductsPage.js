import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SellerProductsPage = ({ user }) => {
  const [products, setProducts] = useState([]);
  const categoryOptions = ["toys","home decor","bags","utensils","cloths","accessories","art","jewelry","others"];
  const materialOptions = ["wood","ceramic-clay","metal","fabric","leather","glass","others"];
  const [loading, setLoading] = useState(false);
  const [edit, setEdit] = useState(null);
  const [msg, setMsg] = useState('');
  const [counts, setCounts] = useState({}); // productId -> ordered qty

  async function load(){
    setLoading(true); setMsg('');
    try {
      const res = await axios.get('/products', { params: { seller: user.email } });
      setProducts(Array.isArray(res.data)? res.data : []);
    } catch { setMsg('Failed to load'); }
    finally { setLoading(false); }
  }

  useEffect(()=>{ load(); loadOrderCounts(); }, []);

  async function loadOrderCounts(){
    try{
      const res = await axios.get('/orders', { params: { seller: user.email } });
      const orders = Array.isArray(res.data) ? res.data : [];
      const map = {};
      for(const o of orders){
        for(const it of (o.items||[])){
          if(!it.productId) continue;
          map[it.productId] = (map[it.productId]||0) + (it.qty||0);
        }
      }
      setCounts(map);
    }catch{}
  }

  function openEdit(p){ setEdit({ ...p }); }
  function closeEdit(){ setEdit(null); }

  async function saveEdit(){
    if (!edit?._id) return;
    try {
      const body = { name: edit.name, price: Number(edit.price||0), description: edit.description, category: edit.category, material: edit.material, image: edit.image, seller: user.email };
      const res = await axios.put(`/products/${encodeURIComponent(edit._id)}`, body);
      if (res.status===200 && res.data?.success !== false) { setMsg('Updated'); closeEdit(); load(); }
      else setMsg(res.data?.message || 'Update failed');
    } catch (e) { setMsg(e.response?.data?.message || 'Network error'); }
  }

  async function setStock(productId, newStock){
    try{
      const res = await axios.patch(`/products/${encodeURIComponent(productId)}/stock`, { stock: Math.max(0, Number(newStock)||0) });
      if(res.data?.success){
        setProducts(prev => prev.map(p => p._id===productId ? res.data.product : p));
      }
    }catch(e){ setMsg(e.response?.data?.message || 'Failed to update stock'); }
  }

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h4 className="mb-0">My Products</h4>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={load}><i className="fas fa-sync-alt me-1"/>Refresh</button>
          <button className="btn btn-sm btn-outline-secondary" onClick={loadOrderCounts}><i className="fas fa-list-ol me-1"/>Reload Orders</button>
        </div>
      </div>
      {msg && <div className="alert alert-info">{msg}</div>}
      {loading && <div className="text-muted">Loading...</div>}
      {!loading && !products.length && <div className="text-muted">No products yet</div>}
      <div className="row g-3">
        {products.map(p => (
          <div key={p._id} className="col-md-4">
            <div className="card h-100">
              <img src={p.image||'https://via.placeholder.com/400x300'} className="card-img-top" style={{height:200, objectFit:'cover'}} alt=""/>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">{p.name}</h6>
                  <button className="btn btn-sm btn-outline-primary" onClick={()=>openEdit(p)}><i className="fas fa-edit"/> Edit</button>
                </div>
                <div className="small text-muted">{p.category}</div>
                <div className="small">₹{p.price||0}</div>
                <hr/>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="me-2"><strong>Stock:</strong> {p.stock ?? 0}</div>
                  <div className="btn-group" role="group">
                    <button className="btn btn-sm btn-outline-secondary" onClick={()=>setStock(p._id, (p.stock||0)-1)}>-</button>
                    <button className="btn btn-sm btn-outline-secondary" onClick={()=>setStock(p._id, (p.stock||0)+1)}>+</button>
                  </div>
                </div>
                <div className="input-group input-group-sm mt-2">
                  <span className="input-group-text">Set</span>
                  <input type="number" className="form-control" defaultValue={p.stock||0} onBlur={e=>setStock(p._id, e.target.value)} />
                </div>
                <div className="mt-2 small text-muted">Ordered qty: {counts[p._id] || 0}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {edit && (
        <div className="modal d-block" tabIndex="-1" role="dialog" style={{background:'rgba(0,0,0,.5)'}}>
          <div className="modal-dialog"><div className="modal-content">
            <div className="modal-header"><h5 className="modal-title">Edit Product</h5><button type="button" className="btn-close" onClick={closeEdit}></button></div>
              <div className="modal-body">
              <div className="mb-2"><label className="form-label">Name</label><input className="form-control" value={edit.name||''} onChange={e=>setEdit({...edit, name:e.target.value})}/></div>
              <div className="mb-2"><label className="form-label">Price</label><input type="number" className="form-control" value={edit.price||0} onChange={e=>setEdit({...edit, price:e.target.value})}/></div>
              <div className="mb-2"><label className="form-label">Category</label>
                <select className="form-select" value={edit.category||''} onChange={e=>setEdit({...edit, category:e.target.value})}>
                  <option value="">Select category</option>
                  {categoryOptions.map(c=> <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="mb-2"><label className="form-label">Material</label>
                <select className="form-select" value={edit.material||''} onChange={e=>setEdit({...edit, material:e.target.value})}>
                  <option value="">Select material</option>
                  {materialOptions.map(m=> <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="mb-2"><label className="form-label">Image URL</label><input className="form-control" value={edit.image||''} onChange={e=>setEdit({...edit, image:e.target.value})}/></div>
              <div className="mb-2"><label className="form-label">Description</label><textarea className="form-control" rows={3} value={edit.description||''} onChange={e=>setEdit({...edit, description:e.target.value})}/></div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={closeEdit}>Cancel</button><button className="btn btn-primary" onClick={saveEdit}>Save</button></div>
          </div></div>
        </div>
      )}
    </div>
  );
};

export default SellerProductsPage;
