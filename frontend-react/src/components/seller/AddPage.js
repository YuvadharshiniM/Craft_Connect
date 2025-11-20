import React, { useState } from 'react';
import axios from 'axios';

const AddPage = ({ user }) => {
  const categoryOptions = ["toys","home decor","bags","utensils","cloths","accessories","art","jewelry","others"];
  const materialOptions = ["wood","ceramic-clay","metal","fabric","leather","glass","others"];
  const [form, setForm] = useState({ name:'', price:'', description:'', category:'', material:'', image:'', stock: 0 });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  function handleChange(e){ setForm({...form, [e.target.name]: e.target.value}); }

  async function submit(e){
    e.preventDefault(); setMsg(''); setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price||0), stock: Number(form.stock||0), seller: user.email };
      const res = await axios.post('/products', payload);
      if (res.status===201 || res.data?.success) { setMsg('Product added'); setForm({ name:'', price:'', description:'', category:'', image:'' }); }
      else setMsg(res.data?.message || 'Failed to add');
    } catch (err) { setMsg(err.response?.data?.message || 'Network error'); }
    finally { setSaving(false); }
  }

  return (
    <div className="container py-3">
      <h4 className="mb-3">Add Item</h4>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={submit} className="card p-3">
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input name="name" className="form-control" value={form.name} onChange={handleChange} required/>
          </div>
          <div className="col-md-6">
            <label className="form-label">Price</label>
            <input name="price" type="number" step="0.01" min="0" className="form-control" value={form.price} onChange={handleChange} required/>
          </div>
          <div className="col-md-4">
            <label className="form-label">Stock</label>
            <input name="stock" type="number" min="0" className="form-control" value={form.stock} onChange={handleChange} required/>
          </div>
          <div className="col-12">
            <label className="form-label">Description</label>
            <textarea name="description" className="form-control" rows={3} value={form.description} onChange={handleChange}/>
          </div>
          <div className="col-md-4">
            <label className="form-label">Category</label>
            <select name="category" className="form-select" value={form.category} onChange={handleChange}>
              <option value="">Select category</option>
              {categoryOptions.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Material</label>
            <select name="material" className="form-select" value={form.material} onChange={handleChange}>
              <option value="">Select material</option>
              {materialOptions.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Image URL</label>
            <input name="image" className="form-control" value={form.image} onChange={handleChange}/>
          </div>
        </div>
        <div className="mt-3 d-flex justify-content-end">
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving?'Saving...':'Add Product'}</button>
        </div>
      </form>
    </div>
  );
};

export default AddPage;
