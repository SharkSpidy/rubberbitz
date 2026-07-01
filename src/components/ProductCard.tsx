import { Link } from 'react-router-dom';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductSwatch from './ProductSwatch';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const displayPrice = product.salePrice ?? product.price;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card__media">
        <ProductSwatch product={product} />
        {product.badge && (
          <span className={`product-card__badge product-card__badge--${product.badge}`}>
            {product.badge === 'new' ? 'New' : product.badge === 'sale' ? 'Sale' : 'Popular'}
          </span>
        )}
        {!product.inStock && <span className="product-card__oos">Out of Stock</span>}
      </div>
      <div className="product-card__body">
        <p className="product-card__sku">{product.sku}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__desc">{product.description}</p>
        <div className="product-card__footer">
          <div className="product-card__price-wrap">
            {product.salePrice && (
              <span className="product-card__price-was">${product.price.toFixed(2)}</span>
            )}
            <span className="product-card__price">${displayPrice.toFixed(2)}</span>
            <span className="product-card__unit">{product.unit}</span>
          </div>
          <button
            className={`product-card__add ${justAdded ? 'product-card__add--success' : ''}`}
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
          >
            {justAdded ? <Check size={17} strokeWidth={2.5} /> : <ShoppingCart size={17} strokeWidth={2} />}
          </button>
        </div>
      </div>
    </Link>
  );
}
