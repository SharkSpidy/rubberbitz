import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { categories } from '../data/products';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__col footer__col--brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">RB</span>
            <span>rubberbits</span>
          </div>
          <p className="footer__about">
            rubberbits and Industrial Conveyors (a division of Sigmma Engineering Ltd) has
            been dedicated to customer service for over 45 years, supplying, manufacturing
            and distributing top-quality industrial rubber products across New Zealand.
          </p>
          <div className="footer__social">
            <a href="https://www.facebook.com/Rubber-Bits-NZ-381414975660396" aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={17} /></a>
            <a href="https://www.instagram.com/rubberbits_nz/" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={17} /></a>
            <a href="https://www.linkedin.com/in/sigmma-petone-7a3763144/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
            <a href="https://twitter.com/SigmmaEngg" aria-label="Twitter" target="_blank" rel="noreferrer"><Twitter size={17} /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Shop Categories</h4>
          <ul>
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link to={`/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>More Categories</h4>
          <ul>
            {categories.slice(6).map((c) => (
              <li key={c.id}>
                <Link to={`/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact Us</h4>
          <ul className="footer__contact">
            <li>
              <MapPin size={15} strokeWidth={2} />
              <span>12 Victoria Street, Petone, Lower Hutt 5012, Wellington, New Zealand</span>
            </li>
            <li>
              <Phone size={15} strokeWidth={2} />
              <a href="tel:+64275683748">+64 27 568 3748</a>
            </li>
            <li>
              <Mail size={15} strokeWidth={2} />
              <a href="mailto:info@rubberbitsnz.com">info@rubberbitsnz.com</a>
            </li>
          </ul>
          <Link to="/contact" className="btn btn--primary footer__contact-btn">
            Get a Quote
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <p>&copy; {year} rubberbits — Industrial Rubber Suppliers NZ. All rights reserved.</p>
        <p className="footer__demo-note">Demo storefront for shop.rubberbitsnz.com</p>
      </div>
    </footer>
  );
}
