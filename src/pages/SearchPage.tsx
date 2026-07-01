import { useSearchParams, Link } from 'react-router-dom';
import { searchProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumbs from '../components/Breadcrumbs';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const results = searchProducts(query);

  return (
    <div className="search-page">
      <Breadcrumbs crumbs={[{ label: 'Search Results' }]} />
      <div className="category-page__header">
        <h1>Search Results</h1>
        <p>
          {results.length} result{results.length !== 1 ? 's' : ''} for <strong>&ldquo;{query}&rdquo;</strong>
        </p>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <p>No products matched your search. Try a different term, or get in touch — we likely stock it.</p>
          <Link to="/contact" className="btn btn--primary">Contact Us</Link>
        </div>
      ) : (
        <div className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
