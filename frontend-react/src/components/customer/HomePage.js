import React from 'react';

const HomePage = () => {
  return (
    <div className="page-bg">
      <div className="container py-4" style={{minHeight: 'calc(100vh - 200px)'}}>
      {/* Hero */}
      <div className="hero mb-4 p-4 rounded bg-white shadow-sm shake-on-hover">
        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="stat-pill small"><i className="fas fa-leaf me-1 text-success"></i>Eco friendly</span>
          <span className="stat-pill small"><i className="fas fa-hand-holding-heart me-1 text-danger"></i>Handmade</span>
          <span className="stat-pill small"><i className="fas fa-truck me-1 text-primary"></i>Fast delivery</span>
        </div>
        <div className="row g-3 align-items-center">
          <div className="col-lg-8">
            <h1 className="h3 mb-2">Discover artisan-made pieces that make your home <span className="sparkle">shine</span></h1>
            <p className="mb-3">Handcrafted by local creators. Thoughtfully sourced, beautifully finished. Find unique decor and heartfelt gifts that tell a story.</p>
            <div className="d-flex gap-2">
              <a className="btn btn-primary btn-sm" href="/products"><i className="fas fa-shopping-bag me-1"></i> Shop Products</a>
              <a className="btn btn-outline-primary btn-sm" href="#artisan-spotlight"><i className="fas fa-compass me-1"></i> Learn about Crafts</a>
            </div>
          </div>
          <div className="col-lg-4">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgpzPVA-6W4AOaBkwtTM4WOFXgtYQeOxmO3C5w1vMAvNsZ0-6FpHcQIENDtjGysB9AZi8&usqp=CAU" className="img-fluid rounded" alt="Crafts"/>
          </div>
        </div>
      </div>

      {/* Artisan spotlight (replaces categories) */}
      <section id="artisan-spotlight" className="row gy-3 mb-4">
        <div className="col-12">
          <div className="card p-3 d-flex flex-column flex-md-row gap-3 align-items-center shadow-sm shake-on-hover">
            <img
              src="https://www.boontoon.com/blog/wp-content/uploads/2014/07/Nepali-Handicraft.jpg"
              alt="Artisan at work"
              className="img-fluid rounded"
              style={{maxWidth: 420, objectFit: 'cover'}}
            />
            <div>
              <h5 className="mb-2">Celebrating Crafts & the People Who Make Them</h5>
              <p className="small mb-2">
                Every item you find here is handcrafted by skilled artisans — people preserving traditions,
                using sustainable materials, and adding a personal touch to every piece. When you buy
                from Craft Connect, you support livelihoods and keep craft heritage alive.
              </p>
              <p className="small text-muted mb-0">
                Explore one-of-a-kind decor, handmade gifts, and ethically made everyday items — each with
                a story and a maker behind it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Image + Crafted with care */}
      <div className="card border-0 shadow-sm overflow-hidden mb-4 shake-on-hover">
        <div className="row g-0 align-items-stretch">
          <div className="col-md-7">
            <img src="https://www.cheggindia.com/wp-content/uploads/2025/06/gk-268787-handicrafts-of-india-v1.png" className="w-100" style={{height: 260, objectFit: 'cover'}} alt="Crafts showcase"/>
          </div>
          <div className="col-md-5 d-flex">
            <div className="p-4 align-self-center">
              <h5 className="mb-3">Crafted with care</h5>
              <p className="mb-2">Each piece is made by hand, supporting local artisans and sustainable materials.</p>
              <p className="mb-2">Discover unique designs you won’t find in big stores.</p>
              <p className="mb-2">Enjoy fast delivery and simple returns for peace of mind.</p>
              <p className="mb-0">Bring home decor that tells a story and lasts for years.</p>
            </div>
          </div>
        </div>
      </div>



      <div className="card border-0 shadow-sm overflow-hidden shake-on-hover">
        <div className="row g-0 align-items-stretch">
          <div className="col-md-5 d-flex">
            <div className="p-4 align-self-center">
              <h5 className="mb-3">Handmade with Heart</h5>
              <p className="mb-2">Every creation is carefully crafted, celebrating the skill of local artisans.</p>
              <p className="mb-2">Find one-of-a-kind pieces that add warmth and personality to your space.</p>
              <p className="mb-2">We ensure quick shipping and hassle-free returns for your comfort.</p>
              <p className="mb-0">Choose decor that carries tradition, culture, and timeless beauty.</p>
            </div>
          </div>
          <div className="col-md-7">
            <img 
              src="https://somefinehandicrafts.com/wp-content/uploads/2020/09/art-story.jpg" 
              className="w-100" 
              style={{height: 260, objectFit: 'cover'}} 
              alt="Handmade crafts showcase" 
            />
          </div>
        </div>
      </div>




      <footer className="bg-pink text-light py-4 mt-5" style={{width:'100vw', marginLeft:'calc(50% - 50vw)'}}>
        <div className="container text-center">
          <h6 className="mb-2">© {new Date().getFullYear()} YourBrand. All rights reserved.</h6>
          <p className="mb-2">Crafted with love, supporting artisans & sustainable living.</p>
          <div>
            <a href="#" className="text-light mx-2 text-decoration-none">Home</a>
            <a href="#" className="text-light mx-2 text-decoration-none">About</a>
            <a href="#" className="text-light mx-2 text-decoration-none">Shop</a>
            <a href="#" className="text-light mx-2 text-decoration-none">Contact</a>
          </div>
        </div>
      </footer>


    </div>
  </div>
  );
};

export default HomePage;
