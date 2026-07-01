import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Wrench, Award } from 'lucide-react';
import { categories, getFeaturedProducts, getNewArrivals } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__eyebrow">Trusted NZ Supplier Since 1979</span>
          <h1>Single Source Solution for All Rubber Products</h1>
          <p>
            Industrial-grade rubber sheets, tubes, mats, gaskets, extrusions and mouldings —
            stocked, cut-to-size, and shipped across New Zealand.
          </p>
          <div className="hero__actions">
            <Link to="/category/rubber-sheets" className="btn btn--primary btn--lg">
              Shop Products <ArrowRight size={17} strokeWidth={2.25} />
            </Link>
            <Link to="/contact" className="btn btn--outline btn--lg">
              Request Custom Quote
            </Link>
          </div>
        </div>
        <div className="hero__panel">
          <div className="hero__panel-grid">
            {categories.slice(0, 4).map((c) => (
              <Link key={c.id} to={`/category/${c.slug}`} className="hero__panel-tile">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="trust-strip__item">
          <Award size={22} strokeWidth={1.5} />
          <div>
            <strong>45+ Years</strong>
            <span>Industry experience</span>
          </div>
        </div>
        <div className="trust-strip__item">
          <Wrench size={22} strokeWidth={1.5} />
          <div>
            <strong>Custom Cutting</strong>
            <span>Cut to your spec</span>
          </div>
        </div>
        <div className="trust-strip__item">
          <Truck size={22} strokeWidth={1.5} />
          <div>
            <strong>NZ-Wide Delivery</strong>
            <span>Fast despatch</span>
          </div>
        </div>
        <div className="trust-strip__item">
          <ShieldCheck size={22} strokeWidth={1.5} />
          <div>
            <strong>Quality Assured</strong>
            <span>Industrial grade materials</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <h2>Shop by Category</h2>
          <Link to="/category/rubber-sheets" className="section__link">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c.id} to={`/category/${c.slug}`} className="category-tile">
              <span className="category-tile__name">{c.name}</span>
              <span className="category-tile__count">{c.subcategories.length} types</span>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section section--alt">
          <div className="section__header">
            <h2>Popular Products</h2>
          </div>
          <div className="product-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section className="section">
          <div className="section__header">
            <h2>New Arrivals</h2>
          </div>
          <div className="product-grid">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="cta-banner">
        <div>
          <h2>Can't find what you're after?</h2>
          <p>We custom-cut and fabricate rubber products to your exact specifications.</p>
        </div>
        <Link to="/contact" className="btn btn--primary btn--lg">
          Talk to Our Team <ArrowRight size={17} strokeWidth={2.25} />
        </Link>
      </section>
    </div>
  );
}
