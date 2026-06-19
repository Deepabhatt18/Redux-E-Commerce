import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import ProductCard from './ProductCard';
import { fetchProducts } from '../store/productSlice';

function ProductGrid() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(s => s.products);
  const { category, minPrice, maxPrice } = useSelector(s => s.filters);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filtered = items.filter(p =>
    (category === 'all' || p.category === category) &&
    p.price >= minPrice && p.price <= maxPrice
  );

  if (loading) return (
    <div id="product-section">
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    </div>
  );

  if (error) return (
    <div id="product-section">
      <p className="error-msg">{error}</p>
    </div>
  );

  return (
    <div id="product-section">
      <div className="section-header">
        <h3>Products</h3>
        <span className="product-count-badge">{filtered.length} items</span>
      </div>
      <div id="product-grid">
        {filtered.length === 0
          ? <p className="no-products">No products match your filters</p>
          : filtered.map(p => <ProductCard key={p.id} product={p} />)
        }
      </div>
    </div>
  );
}

export default ProductGrid;