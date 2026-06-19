function Footer() {
  return (
    <footer id="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Redux E-Commerce</h2>
          <p>A modern shopping experience built with React & Redux Toolkit</p>
          <div className="footer-badges">
            <span className="badge">React 18</span>
            <span className="badge">Redux Toolkit</span>
            <span className="badge">Vite</span>
            <span className="badge">FakeStore API</span>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Products</a></li>
            <li><a href="#">Cart</a></li>
            <li><a href="#">Favorites</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Categories</h4>
          <ul>
            <li><a href="#">Electronics</a></li>
            <li><a href="#">Men's Clothing</a></li>
            <li><a href="#">Women's Clothing</a></li>
            <li><a href="#">Jewelery</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Developer</h4>
          <ul>
            <li><a href="#">Deepa Bhatt</a></li>
            <li><a href="#">GitHub</a></li>
            <li><a href="#">Portfolio</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Redux E-Commerce — Built with ❤️ using Redux Toolkit</p>
        <p>Powered by <a href="https://fakestoreapi.com" target="_blank">FakeStore API</a></p>
      </div>
    </footer>
  );
}

export default Footer;