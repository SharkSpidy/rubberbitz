import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export default function Header({ onMenuToggle, isMobileMenuOpen }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount, toggleCart } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="header">
      <div className="header__inner">
        <button
          className="header__menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle category menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link to="/" className="header__logo">
          <span className="header__logo-mark">RB</span>
          <span className="header__logo-text">
            <span className="header__logo-title">rubberbits</span>
            <span className="header__logo-sub">Industrial Rubber &amp; Conveyors</span>
          </span>
        </Link>

        <form className="header__search" onSubmit={handleSearch} role="search">
          <input
            type="search"
            placeholder="Search products, SKU, or category…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit" aria-label="Submit search">
            <Search size={18} strokeWidth={2.25} />
          </button>
        </form>

        <div className="header__actions">
          <Link to="/account" className="header__action-btn" aria-label="My account">
            <User size={20} strokeWidth={1.75} />
            <span className="header__action-label">Account</span>
          </Link>
          <button
            className="header__action-btn header__cart-btn"
            onClick={toggleCart}
            aria-label="Open cart"
          >
            <ShoppingCart size={20} strokeWidth={1.75} />
            <span className="header__action-label">Cart</span>
            {itemCount > 0 && <span className="header__cart-badge">{itemCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile search row */}
      <form className="header__search header__search--mobile" onSubmit={handleSearch} role="search">
        <input
          type="search"
          placeholder="Search products…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search products"
        />
        <button type="submit" aria-label="Submit search">
          <Search size={18} strokeWidth={2.25} />
        </button>
      </form>
    </header>
  );
}
