import ProductCard from '../store/ProductCard';

export default function RelatedProducts({ title = 'Related Products', subtitle, products = [] }) {
  if (!products.length) return null;

  return (
    <section className="related-section">
      <div className="related-head">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="product-grid-modern">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
