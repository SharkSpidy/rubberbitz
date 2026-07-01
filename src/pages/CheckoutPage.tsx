import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Breadcrumbs from '../components/Breadcrumbs';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const gst = subtotal * 0.15;
  const total = subtotal + gst;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (items.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <CheckCircle2 size={56} strokeWidth={1.25} />
          <h1>Order Received</h1>
          <p>
            Thank you — this is a demo storefront, so no payment has been processed. In
            production, you would receive an order confirmation email and tracking details here.
          </p>
          <Link to="/" className="btn btn--primary btn--lg">Back to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <Breadcrumbs crumbs={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <h1>Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <fieldset>
            <legend>Contact Information</legend>
            <div className="form-row">
              <label>
                Email
                <input type="email" required placeholder="you@company.co.nz" />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Delivery Address</legend>
            <div className="form-row form-row--split">
              <label>
                First Name
                <input type="text" required />
              </label>
              <label>
                Last Name
                <input type="text" required />
              </label>
            </div>
            <div className="form-row">
              <label>
                Company (optional)
                <input type="text" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Street Address
                <input type="text" required />
              </label>
            </div>
            <div className="form-row form-row--split">
              <label>
                City
                <input type="text" required />
              </label>
              <label>
                Postcode
                <input type="text" required />
              </label>
            </div>
            <div className="form-row">
              <label>
                Phone
                <input type="tel" required />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Payment</legend>
            <div className="payment-note">
              <Lock size={15} strokeWidth={2} />
              Demo checkout — no real payment will be processed.
            </div>
            <div className="form-row form-row--split">
              <label>
                Card Number
                <input type="text" placeholder="•••• •••• •••• ••••" required />
              </label>
              <label>
                Expiry
                <input type="text" placeholder="MM/YY" required />
              </label>
            </div>
            <div className="form-row">
              <label>
                CVC
                <input type="text" placeholder="•••" required />
              </label>
            </div>
          </fieldset>

          <button type="submit" className="btn btn--primary btn--lg btn--full">
            Place Order — ${total.toFixed(2)}
          </button>
        </form>

        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <ul className="checkout-summary-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id}>
                <span>{product.name} × {quantity}</span>
                <span>${((product.salePrice ?? product.price) * quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="cart-summary__row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary__row">
            <span>GST (15%)</span>
            <span>${gst.toFixed(2)}</span>
          </div>
          <div className="cart-summary__row cart-summary__row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
