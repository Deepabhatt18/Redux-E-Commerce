import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/cartSlice';
import { addFavorite, removeFavorite } from '../store/favoritesSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const favorites = useSelector(s => s.favorites.items);
  const isFavorite = favorites.some(i => i.id === product.id);

  return (
    <div className="product-card">
      <button
        className={`fav-btn ${isFavorite ? 'fav-active' : ''}`}
        onClick={() =>
          isFavorite
            ? dispatch(removeFavorite(product.id))
            : dispatch(addFavorite(product))
        }>
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <div className="product-img-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-img"
        />
      </div>
      <h4>{product.title}</h4>
      <p className="product-price">${product.price}</p>
      <span className="product-category">{product.category}</span>
      <button
        className="add-to-cart-btn"
        onClick={() => dispatch(addItem(product))}>
        + Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;