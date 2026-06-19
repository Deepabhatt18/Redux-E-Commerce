import './App.css';
import SidebarFilter from './components/SidebarFilter';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Favorites from './components/Favorites';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <div className="app-header">
        <h1>Redux E-Commerce</h1>
        <p>Powered by Redux Toolkit</p>
      </div>
      <div className="app-container">
        <SidebarFilter />
        <ProductGrid />
        <div className="right-panel">
          <Cart />
          <Favorites />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;