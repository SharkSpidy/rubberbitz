import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductSwatch from './ProductSwatch';

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, updateQuantity, removeItem, subtotal, itemCount } = useCart();

  return (
    <>
      <div
        className={`cart-overlay ${isCartOpen ? 'cart-overlay--visible' : ''}`}
        onClick={closeCart}
        aria-hidden={!isCartOpen}
      />
      <aside
        className={`cart-drawer ${isCartOpen ? 'cart-drawer--open' : ''}`}
        aria-hidden={!isCartOpen}
        aria-label="Shopping cart"
      >
        <div className="cart-drawer__header">
          <h2>
            <ShoppingBag size={19} strokeWidth={2} />
            Your Cart {itemCount > 0 && <span>({itemCount})</span>}
          </h2>
          <button onClick={closeCart} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <ShoppingBag size={40} strokeWidth={1.25} />
            <p>Your cart is empty.</p>
            <button className="btn btn--primary" onClick={closeCart}>
              Continue Browsing
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-drawer__items">
              {items.map(({ product, quantity }) => {
                const price = product.salePrice ?? product.price;
                return (
                  <li key={product.id} className="cart-item">
                    <div className="cart-item__media">
                      <ProductSwatch product={product} />
                    </div>
                    <div className="cart-item__details">
                      <Link to={`/product/${product.id}`} className="cart-item__name" onClick={closeCart}>
                        {product.name}
                      </Link>
                      <p className="cart-item__sku">{product.sku}</p>
                      <div className="cart-item__row">
                        <div className="cart-item__qty">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{quantity}</span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <span className="cart-item__price">
                          ${(price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 size={15} strokeWidth={2} />
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="cart-drawer__footer">
              <div className="cart-drawer__subtotal">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <p className="cart-drawer__note">
                GST and freight calculated at checkout. Trade account holders receive invoiced terms.
              </p>
              <Link to="/cart" className="btn btn--secondary btn--full" onClick={closeCart}>
                View Cart
              </Link>
              <Link to="/checkout" className="btn btn--primary btn--full" onClick={closeCart}>
                Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
