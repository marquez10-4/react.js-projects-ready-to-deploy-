// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <nav>
          <div className="logo">🌺 FlowerGarlands</div>
          <ul className="nav-links">
            <li>Home</li>
            <li>Shop</li>
            <li>Occasions</li>
            <li>Contact</li>
            <li className="cart">🛒 Cart (0)</li>
          </ul>
        </nav>
      </header>

      {/* Main Advertisement Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Fresh Flower Garlands</h1>
          <h2>For Every Occasion</h2>
          <p className="offer">🌼 Special Offer: Buy 2 Get 1 Free! 🌼</p>
          <p className="description">
            Handcrafted with love, delivered fresh to your doorstep
          </p>
          <div className="cta-buttons">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-secondary">View Collection</button>
          </div>
        </div>
        <div className="hero-image">
          {/* You can replace this with actual image */}
          <div className="garland-showcase">
            <span className="flower">🌺</span>
            <span className="flower">🌸</span>
            <span className="flower">🌼</span>
            <span className="flower">🌻</span>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured">
        <h2>Our Best Selling Garlands</h2>
        <div className="products">
          <div className="product-card">
            <span className="product-emoji">🌹</span>
            <h3>Rose Garland</h3>
            <p>Fresh red roses for weddings</p>
            <p className="price">₹299</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
          <div className="product-card">
            <span className="product-emoji">🌼</span>
            <h3>Marigold Garland</h3>
            <p>Traditional festival special</p>
            <p className="price">₹199</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
          <div className="product-card">
            <span className="product-emoji">🌸</span>
            <h3>Mixed Flower Garland</h3>
            <p>Colorful mix for all occasions</p>
            <p className="price">₹249</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
          <div className="product-card">
            <span className="product-emoji">🌺</span>
            <h3>Jasmine Garland</h3>
            <p>Fragrant & elegant</p>
            <p className="price">₹349</p>
            <button className="add-to-cart">Add to Cart</button>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="special-offer">
        <div className="offer-content">
          <h2>Pooja Special</h2>
          <p>20% off on all temple garlands</p>
          <p className="code">Use Code: POOJA20</p>
          <button className="btn-primary">Shop Pooja Items</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 FlowerGarlands.com | Fresh flowers delivered daily</p>
        <p>📞 Call us: +91 98765 43210 | 📧 Email: order@flowergarlands.com</p>
      </footer>
    </div>
  );
}

export default App;
