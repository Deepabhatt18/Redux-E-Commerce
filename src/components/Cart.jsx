import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../store/cartSlice';

function Cart() {
  const { items } = useSelector(s => s.cart);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div id="cart">
      <h3>
        Cart
        <span className="cart-badge">{items.length}</span>
      </h3>

      {items.length === 0
        ? <p id="cart-empty">Your cart is empty</p>
        : (
          <div id="cart-items">
            {items.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">₹{item.price.toLocaleString()}</p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => dispatch(removeItem(item.id))}>
                  ✕
                </button>
              </div>
            ))}
          </div>
        )
      }

      {items.length > 0 && (
        <div id="cart-total">
          <div className="total-row">
            <span>Total</span>
            <span className="total-amount">₹{total.toLocaleString()}</span>
          </div>
          <button className="checkout-btn">Checkout</button>
        </div>
      )}
    </div>
  );
}

export default Cart;