import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { getCategoryBySlug, getProductsByCategory, getProductsBySubcategory } from '../data/products';
import ProductCard from '../components/ProductCard';
import Breadcrumbs from '../components/Breadcrumbs';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export default function CategoryPage() {
  const { categorySlug, subcategorySlug } = useParams<{
    categorySlug: string;
    subcategorySlug?: string;
  }>();
  const [sort, setSort] = useState<SortOption>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const category = getCategoryBySlug(categorySlug ?? '');
  const activeSub = category?.subcategories.find((s) => s.slug === subcategorySlug);

  const baseProducts = useMemo(() => {
    if (subcategorySlug && activeSub) {
      return getProductsBySubcategory(activeSub.id);
    }
    return getProductsByCategory(categorySlug ?? '');
  }, [categorySlug, subcategorySlug, activeSub]);

  const products = useMemo(() => {
    let list = [...baseProducts];
    if (inStockOnly) list = list.filter((p) => p.inStock);
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case 'price-desc':
        list.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    }
    return list;
  }, [baseProducts, sort, inStockOnly]);

  if (!category) {
    return (
      <div className="not-found">
        <h1>Category Not Found</h1>
        <p>The category you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn--primary">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="category-page">
      <Breadcrumbs
        crumbs={
          activeSub
            ? [
                { label: category.name, to: `/category/${category.slug}` },
                { label: activeSub.name },
              ]
            : [{ label: category.name }]
        }
      />

      <div className="category-page__header">
        <h1>{activeSub ? activeSub.name : category.name}</h1>
        <p>{category.description}</p>
      </div>

      {!activeSub && category.subcategories.length > 0 && (
        <div className="subcategory-chips">
          {category.subcategories.map((sub) => (
            <Link key={sub.id} to={`/category/${category.slug}/${sub.slug}`} className="subcategory-chip">
              {sub.name}
            </Link>
          ))}
        </div>
      )}

      <div className="category-page__toolbar">
        <span className="category-page__count">
          {products.length} product{products.length !== 1 ? 's' : ''}
        </span>
        <div className="category-page__controls">
          <label className="filter-checkbox">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In stock only
          </label>
          <div className="sort-control">
            <SlidersHorizontal size={14} strokeWidth={2} />
            <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
            </select>
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products found in this category yet.</p>
          <Link to="/contact" className="btn btn--primary">Request This Product</Link>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
