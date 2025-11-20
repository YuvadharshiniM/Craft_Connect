import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const ProductsPage = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const categoryOptions = ["toys","home decor","bags","utensils","cloths","accessories","art","jewelry","others"];
  const materialOptions = ["wood","ceramic-clay","metal","fabric","leather","glass","others"];
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [priceBucket, setPriceBucket] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [details, setDetails] = useState(null);

  const cartKey = `cart:${user.email}`;
  const wishlistKey = `wishlist:${user.email}`;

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

  function saveCart(next) { localStorage.setItem(cartKey, JSON.stringify(next)); }
  function getCart() { try { return JSON.parse(localStorage.getItem(cartKey) || '[]'); } catch { return []; } }

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return products.filter(p => {
      if (selectedCategory && (p.category||'') !== selectedCategory) return false;
      if (selectedMaterial && (p.material||'') !== selectedMaterial) return false;
      const price = Number(p.price || 0);
      // priceBucket mapping
      if (priceBucket) {
        switch(priceBucket) {
          case 'below100': if (!(price < 100)) return false; break;
          case '100_500': if (!(price >=100 && price <=500)) return false; break;
          case '500_1000': if (!(price >500 && price <=1000)) return false; break;
          case '1000_2000': if (!(price >1000 && price <=2000)) return false; break;
          case '2000_3000': if (!(price >2000 && price <=3000)) return false; break;
          case '3000_above': if (!(price >3000)) return false; break;
          default: break;
        }
      }
      return (`${p.name} ${p.description} ${p.category} ${p.seller}`).toLowerCase().includes(q);
    });
  }, [products, query, selectedCategory, selectedMaterial, priceBucket]);

  function addToCart(prod) {
    const cart = getCart();
    const existing = cart.find(c => c.id === prod._id);
    if (existing) existing.qty = (existing.qty||1)+1; else cart.push({ id: prod._id, name: prod.name, price: prod.price||0, image: prod.image||'', qty: 1 });
    saveCart(cart);
    alert('Added to cart');
  }

  function getWishlist(){ try { return JSON.parse(localStorage.getItem(wishlistKey) || '[]'); } catch { return []; } }
  function toggleWishlist(prodId){
    const wl = getWishlist();
    const has = wl.includes(prodId);
    const next = has ? wl.filter(id=>id!==prodId) : [...wl, prodId];
    localStorage.setItem(wishlistKey, JSON.stringify(next));
    // trigger re-render
    setProducts(prev=>[...prev]);
  }

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Products</h4>
        <div style={{maxWidth: 520}} className="d-flex gap-2">
          <input className="form-control" placeholder="Search products" value={query} onChange={e=>setQuery(e.target.value)} />
        </div>
      </div>
      <div className="mb-3 d-flex gap-2 align-items-center">
        <div style={{maxWidth:520}} className="d-flex gap-2">
          <input className="form-control" placeholder="Search products" value={query} onChange={e=>setQuery(e.target.value)} />
          <button className="btn btn-outline-pink" onClick={()=>setShowFilters(s=>!s)}>{showFilters ? 'Hide Filters' : 'Filters'}</button>
        </div>
      </div>
      {showFilters && (
        <div className="mb-3 d-flex gap-2 align-items-center flex-wrap">
          <div style={{minWidth:200}}>
            <label className="form-label small mb-1">Category</label>
            <select className="form-select" value={selectedCategory} onChange={e=>setSelectedCategory(e.target.value)}>
              <option value="">All categories</option>
              {categoryOptions.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{minWidth:200}}>
            <label className="form-label small mb-1">Material</label>
            <select className="form-select" value={selectedMaterial} onChange={e=>setSelectedMaterial(e.target.value)}>
              <option value="">All materials</option>
              {materialOptions.map(m=> <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div style={{minWidth:260}}>
            <label className="form-label small mb-1">Price</label>
            <div className="d-flex gap-2 flex-wrap">
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb1" value="" checked={priceBucket===''} onChange={()=>setPriceBucket('')} />
                <label className="form-check-label" htmlFor="pb1">All</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb2" value="below100" checked={priceBucket==='below100'} onChange={()=>setPriceBucket('below100')} />
                <label className="form-check-label" htmlFor="pb2">Below ₹100</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb3" value="100_500" checked={priceBucket==='100_500'} onChange={()=>setPriceBucket('100_500')} />
                <label className="form-check-label" htmlFor="pb3">₹100–₹500</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb4" value="500_1000" checked={priceBucket==='500_1000'} onChange={()=>setPriceBucket('500_1000')} />
                <label className="form-check-label" htmlFor="pb4">₹500–₹1000</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb5" value="1000_2000" checked={priceBucket==='1000_2000'} onChange={()=>setPriceBucket('1000_2000')} />
                <label className="form-check-label" htmlFor="pb5">₹1000–₹2000</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb6" value="2000_3000" checked={priceBucket==='2000_3000'} onChange={()=>setPriceBucket('2000_3000')} />
                <label className="form-check-label" htmlFor="pb6">₹2000–₹3000</label>
              </div>
              <div className="form-check">
                <input className="form-check-input" type="radio" name="priceBucket" id="pb7" value="3000_above" checked={priceBucket==='3000_above'} onChange={()=>setPriceBucket('3000_above')} />
                <label className="form-check-label" htmlFor="pb7">₹3000+</label>
              </div>
            </div>
          </div>
          <div className="d-flex align-items-end">
            <button className="btn btn-sm btn-outline-secondary me-2" onClick={()=>{ setPriceBucket(''); setSelectedCategory(''); setSelectedMaterial(''); setQuery(''); setShowFilters(false); }}>Clear Filters</button>
          </div>
        </div>
      )}
      {loading && <div className="text-muted">Loading products...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row g-3">
        {filtered.map(p => (
          <div key={p._id} className="col-md-3">
            <div className="card product-card h-100">
              <img src={p.image||'https://via.placeholder.com/400x300'} alt={p.name} className="card-img-top" style={{height:200, objectFit:'cover'}} />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title mb-1">{p.name}</h6>
                <p className="text-muted small mb-2">{p.category} {p.material ? ` • ${p.material}` : ''}</p>
                <p className="card-text small text-truncate mb-2">{p.description}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <div className="fw-semibold">₹{String(p.price||0)}</div>
                  <div className="d-flex gap-2 align-items-center">
                    <button className="btn btn-sm btn-outline-secondary" onClick={()=>setDetails(p)}>Details</button>
                    <button className="btn btn-sm wishlist-btn" onClick={()=>toggleWishlist(p._id)} title="Toggle wishlist" aria-pressed={getWishlist().includes(p._id)}>
                      <i className={getWishlist().includes(p._id) ? 'fas fa-heart text-pink' : 'far fa-heart'} style={{fontSize:18}}></i>
                    </button>
                    <button className="btn btn-sm btn-outline-primary" onClick={()=>addToCart(p)} disabled={(p.stock||0) <= 0}>{(p.stock||0) <= 0 ? 'Out of stock' : 'Add'}</button>
                  </div>
                </div>
                <div className="mt-2">
                  { (p.stock||0) === 0 && <div className="text-danger small">Out of stock</div> }
                  { (p.stock||0) > 0 && (p.stock||0) <=3 && <div className="text-warning small">Low stock: {p.stock}</div> }
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {details && (
        <div className="modal d-block" tabIndex="-1" role="dialog" style={{background:'rgba(0,0,0,.5)'}}>
          <div className="modal-dialog"><div className="modal-content">
            <div className="modal-header"><h5 className="modal-title">{details.name}</h5><button type="button" className="btn-close" onClick={()=>setDetails(null)}></button></div>
            <div className="modal-body">
              <img src={details.image||'https://via.placeholder.com/400x300'} alt="" className="img-fluid mb-2"/>
              <p><strong>Category:</strong> {details.category || '—'}</p>
              <p><strong>Material:</strong> {details.material || '—'}</p>
              <p><strong>Seller:</strong> {details.seller || '—'}</p>
              <p>{details.description}</p>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={()=>setDetails(null)}>Close</button></div>
          </div></div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
