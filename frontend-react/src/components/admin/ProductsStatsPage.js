import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ProductsStatsPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState([]);

  useEffect(() => {
    const load = async () => {
      setLoading(true); setError('');
      try {
        const res = await axios.get('/admin/products-stats');
        const summaryRes = await axios.get('/admin/products-summary');
        setItems(Array.isArray(res.data) ? res.data : []);
        setSummary(Array.isArray(summaryRes.data) ? summaryRes.data : []);
      } catch (e) {
        setError('Failed to load stats');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Products Stock & Orders</h4>
        <button className="btn btn-sm btn-outline-secondary" onClick={() => window.location.reload()}>Refresh</button>
      </div>
      {loading && <div className="text-muted">Loading...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        <div className="col-md-8">
          <h5>Products</h5>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Seller</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Orders</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p, i) => (
                  <tr key={p._id}>
                    <td>{i+1}</td>
                    <td>{p.name}</td>
                    <td>{p.seller}</td>
                    <td>₹{p.price}</td>
                    <td>{p.stock ?? 0}</td>
                    <td>{p.orderCount ?? 0}</td>
                    <td>{p.updatedAt ? new Date(p.updatedAt).toLocaleString() : ''}</td>
                    <td>
                      <button className="btn btn-sm btn-danger" onClick={async ()=>{
                        if (!window.confirm('Delete this product permanently?')) return;
                        try {
                          const res = await axios.delete(`/admin/product/${encodeURIComponent(p._id)}`);
                          if (res.data?.success) setItems(prev => prev.filter(x => x._id !== p._id));
                          else alert(res.data?.message || 'Failed');
                        } catch (e) { alert('Error deleting product'); }
                      }}>Delete</button>
                    </td>
                  </tr>
                ))}
                {!items.length && !loading && (
                  <tr><td colSpan="7" className="text-center">No products</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-md-4">
          <h5>Summary by Category</h5>
          <div className="table-responsive">
            <table className="table table-sm table-bordered">
              <thead>
                <tr><th>Category</th><th>Products</th><th>Orders</th></tr>
              </thead>
              <tbody>
                {summary.map(s => (
                  <tr key={s.category}><td>{s.category}</td><td>{s.productCount}</td><td>{s.orderCount}</td></tr>
                ))}
                {!summary.length && <tr><td colSpan="3" className="text-center">No data</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsStatsPage;
