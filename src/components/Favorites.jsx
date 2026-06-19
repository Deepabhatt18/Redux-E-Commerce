import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite } from '../store/favoritesSlice';
import { addItem } from '../store/cartSlice';

function Favorites() {
  const { items } = useSelector(s => s.favorites);
  const dispatch = useDispatch();

  return (
    <div id="favorites">
      <h3>
        Favorites
        <span className="cart-badge">{items.length}</span>
      </h3>

      {items.length === 0
        ? <p id="cart-empty">No favorites yet</p>
        : (
          <div id="fav-items">
            {items.map(item => (
              <div key={item.id} className="fav-item">
                <img src={item.image} alt={item.title} className="fav-img" />
                <div className="fav-info">
                  <p className="cart-item-name">{item.title}</p>
                  <p className="cart-item-price">${item.price}</p>
                  <div className="fav-actions">
                    <button
                      className="add-to-cart-btn"
                      style={{ fontSize: '11px', padding: '6px' }}
                      onClick={() => dispatch(addItem(item))}>
                      Add to Cart
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeFavorite(item.id))}>
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      }
    </div>
  );
}

export default Favorites;