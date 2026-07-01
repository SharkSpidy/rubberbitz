import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductSwatch from '../components/ProductSwatch';
import Breadcrumbs from '../components/Breadcrumbs';

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, itemCount, clearCart } = useCart();
  const gst = subtotal * 0.15;
  const total = subtotal + gst;

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <Breadcrumbs crumbs={[{ label: 'Cart' }]} />
        <div className="empty-state empty-state--lg">
          <ShoppingBag size={48} strokeWidth={1.25} />
          <h1>Your cart is empty</h1>
          <p>Browse our categories to find the rubber products you need.</p>
          <Link to="/" className="btn btn--primary btn--lg">
            Start Shopping <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <Breadcrumbs crumbs={[{ label: 'Cart' }]} />
      <h1>Your Cart ({itemCount} item{itemCount !== 1 ? 's' : ''})</h1>

      <div className="cart-page__layout">
        <div className="cart-page__items">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th aria-label="Remove" />
              </tr>
            </thead>
            <tbody>
              {items.map(({ product, quantity }) => {
                const price = product.salePrice ?? product.price;
                return (
                  <tr key={product.id}>
                    <td>
                      <div className="cart-table__product">
                        <div className="cart-table__media">
                          <ProductSwatch product={product} />
                        </div>
                        <div>
                          <Link to={`/product/${product.id}`}>{product.name}</Link>
                          <p>{product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td>${price.toFixed(2)}<span className="cart-table__unit">{product.unit}</span></td>
                    <td>
                      <div className="qty-stepper qty-stepper--sm">
                        <button onClick={() => updateQuantity(product.id, quantity - 1)} aria-label="Decrease">
                          <Minus size={13} />
                        </button>
                        <span>{quantity}</span>
                        <button onClick={() => updateQuantity(product.id, quantity + 1)} aria-label="Increase">
                          <Plus size={13} />
                        </button>
                      </div>
                    </td>
                    <td className="cart-table__total">${(price * quantity).toFixed(2)}</td>
                    <td>
                      <button
                        className="cart-table__remove"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 size={16} strokeWidth={2} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="cart-page__actions">
            <Link to="/" className="btn btn--outline">Continue Shopping</Link>
            <button className="btn btn--ghost" onClick={clearCart}>Clear Cart</button>
          </div>
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="cart-summary__row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary__row">
            <span>GST (15%)</span>
            <span>${gst.toFixed(2)}</span>
          </div>
          <div className="cart-summary__row">
            <span>Freight</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="cart-summary__row cart-summary__row--total">
            <span>Estimated Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/checkout" className="btn btn--primary btn--lg btn--full">
            Proceed to Checkout <ArrowRight size={17} />
          </Link>
          <p className="cart-summary__note">
            Trade customers: invoiced terms available. Contact us to set up an account.
          </p>
        </aside>
      </div>
    </div>
  );
}
