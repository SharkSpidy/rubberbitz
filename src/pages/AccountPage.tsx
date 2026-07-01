import { Link } from 'react-router-dom';
import { User, Package, MapPin, LogIn } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export default function AccountPage() {
  return (
    <div className="account-page">
      <Breadcrumbs crumbs={[{ label: 'Account' }]} />
      <div className="category-page__header">
        <h1>My Account</h1>
        <p>Sign in to view your order history, manage trade pricing, and save addresses.</p>
      </div>

      <div className="account-grid">
        <form className="account-login">
          <h2><LogIn size={18} strokeWidth={2} /> Sign In</h2>
          <div className="form-row">
            <label>
              Email
              <input type="email" placeholder="you@company.co.nz" />
            </label>
          </div>
          <div className="form-row">
            <label>
              Password
              <input type="password" placeholder="••••••••" />
            </label>
          </div>
          <button type="button" className="btn btn--primary btn--full">Sign In</button>
          <p className="account-login__note">
            New customer? <Link to="/contact">Set up a trade account</Link>
          </p>
        </form>

        <div className="account-features">
          <div className="account-feature">
            <Package size={22} strokeWidth={1.5} />
            <h3>Order History</h3>
            <p>Track current orders and reorder past purchases in a couple of clicks.</p>
          </div>
          <div className="account-feature">
            <User size={22} strokeWidth={1.5} />
            <h3>Trade Pricing</h3>
            <p>Approved trade accounts unlock bulk pricing on industrial rubber products.</p>
          </div>
          <div className="account-feature">
            <MapPin size={22} strokeWidth={1.5} />
            <h3>Saved Addresses</h3>
            <p>Save delivery addresses for faster checkout across multiple job sites.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
