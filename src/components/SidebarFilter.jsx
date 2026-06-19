import { useDispatch, useSelector } from 'react-redux';
import { setCategory, setPriceRange, resetFilters } from '../store/filterSlice';

function SidebarFilter() {
  const dispatch = useDispatch();
  const { maxPrice, category } = useSelector(s => s.filters);

  return (
    <div id="sidebar">
      <h3>Filters</h3>

      <div className="filter-group">
        <label className="filter-label" htmlFor="category-select">Category</label>
        <select
          id="category-select"
          value={category}
          onChange={e => dispatch(setCategory(e.target.value))}>
          <option value="all">All Products</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Max Price (USD)</label>
        <p className="price-display">${maxPrice}</p>
        <input
          id="price-range"
          type="range"
          min="0"
          max="1000"
          value={maxPrice}
          onChange={e => dispatch(setPriceRange({ min: 0, max: +e.target.value }))}
        />
        <div className="price-limits">
          <span>$0</span>
          <span>$1000</span>
        </div>
      </div>

      <button
        className="reset-btn"
        onClick={() => dispatch(resetFilters())}>
        Reset Filters
      </button>
    </div>
  );
}

export default SidebarFilter;