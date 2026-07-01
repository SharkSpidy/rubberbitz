import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Check, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { products, getCategoryBySlug } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductSwatch from '../components/ProductSwatch';
import ProductCard from '../components/ProductCard';
import Breadcrumbs from '../components/Breadcrumbs';

export default function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === productId);
  const category = product ? getCategoryBySlug(product.category) : undefined;
  const subcategory = category?.subcategories.find((s) => s.id === product?.subcategory);

  if (!product) {
    return (
      <div className="not-found">
        <h1>Product Not Found</h1>
        <p>This product may have been removed or the link is incorrect.</p>
        <Link to="/" className="btn btn--primary">Back to Home</Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const displayPrice = product.salePrice ?? product.price;

  return (
    <div className="product-detail">
      <Breadcrumbs
        crumbs={[
          { label: category?.name ?? '', to: category ? `/category/${category.slug}` : undefined },
          ...(subcategory
            ? [{ label: subcategory.name, to: `/category/${category!.slug}/${subcategory.slug}` }]
            : []),
          { label: product.name },
        ]}
      />

      <div className="product-detail__main">
        <div className="product-detail__media">
          <ProductSwatch product={product} />
          {product.badge && (
            <span className={`product-card__badge product-card__badge--${product.badge}`}>
              {product.badge === 'new' ? 'New' : product.badge === 'sale' ? 'Sale' : 'Popular'}
            </span>
          )}
        </div>

        <div className="product-detail__info">
          <p className="product-detail__sku">SKU: {product.sku}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__desc">{product.description}</p>

          <div className="product-detail__price-row">
            {product.salePrice && (
              <span className="product-detail__price-was">${product.price.toFixed(2)}</span>
            )}
            <span className="product-detail__price">${displayPrice.toFixed(2)}</span>
            <span className="product-detail__unit">{product.unit}</span>
          </div>

          <div className={`product-detail__stock ${product.inStock ? 'is-in-stock' : 'is-out-stock'}`}>
            {product.inStock ? (
              <>
                <Check size={15} strokeWidth={2.5} />
                In Stock — {product.stockCount} available
              </>
            ) : (
              'Currently Out of Stock'
            )}
          </div>

          <div className="product-detail__purchase">
            <div className="qty-stepper">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={15} />
              </button>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                aria-label="Quantity"
              />
              <button onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity">
                <Plus size={15} />
              </button>
            </div>
            <button
              className={`btn btn--primary btn--lg product-detail__add ${added ? 'btn--success' : ''}`}
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              {added ? (
                <>
                  <Check size={18} strokeWidth={2.5} /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={18} strokeWidth={2} /> Add to Cart
                </>
              )}
            </button>
          </div>

          <ul className="product-detail__perks">
            <li>
              <Truck size={16} strokeWidth={2} /> Despatched within 1–2 business days
            </li>
            <li>
              <ShieldCheck size={16} strokeWidth={2} /> Industrial-grade quality assured
            </li>
            <li>
              <RotateCcw size={16} strokeWidth={2} /> Custom cutting available on request
            </li>
          </ul>

          <div className="product-detail__specs">
            <h2>Specifications</h2>
            <table>
              <tbody>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section__header">
            <h2>You May Also Need</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
