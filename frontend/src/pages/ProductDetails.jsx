import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCategoryBySlug, getSubcategoryBySlug } from '../data/categories';
import {
  getProductBySlug,
  getRelatedProducts,
  getSimilarProducts,
} from '../data/products';
import Breadcrumb from '../components/common/Breadcrumb';
import ProductGallery from '../components/product/ProductGallery';
import ProductInfo from '../components/product/ProductInfo';
import ProductSpecifications from '../components/product/ProductSpecifications';
import RelatedProducts from '../components/product/RelatedProducts';
import ProductDetailsSkeleton from '../components/skeletons/ProductDetailsSkeleton';

export default function ProductDetails() {
  const { slug } = useParams();
  const [loadedState, setLoadedState] = useState({ slug: null, product: null });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const timer = setTimeout(() => {
      setLoadedState({ slug, product: getProductBySlug(slug) });
    }, 340);
    return () => clearTimeout(timer);
  }, [slug]);

  const loading = loadedState.slug !== slug;
  const product = loadedState.product;

  if (loading) {
    return (
      <div className="container">
        <ProductDetailsSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container not-found-page">
        <h1>Product Not Found</h1>
        <p>We couldn’t find the product you’re looking for. It may have been moved or renamed.</p>
        <Link to="/store" className="btn btn-primary btn-lg">
          Back to Store
        </Link>
      </div>
    );
  }

  const category = getCategoryBySlug(product.category);
  const subcategory = getSubcategoryBySlug(product.category, product.subcategory);
  const related = getRelatedProducts(product, 4);
  const similar = getSimilarProducts(product, 4);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Store', to: '/store' },
  ];
  if (category) {
    breadcrumbs.push({ label: category.name, to: `/store?category=${category.slug}` });
  }
  if (subcategory) {
    breadcrumbs.push({
      label: subcategory.name,
      to: `/store?category=${category.slug}&sub=${subcategory.slug}`,
    });
  }
  breadcrumbs.push({ label: product.name });

  return (
    <div className="container pdp-page animate-fade-in">
      <Breadcrumb items={breadcrumbs} />

      <div className="pdp-grid">
        <ProductGallery key={`gal-${product.id}`} images={product.images} productName={product.name} />
        <ProductInfo key={`info-${product.id}`} product={product} />
      </div>

      <ProductSpecifications product={product} />

      <RelatedProducts
        title="Related Products"
        subtitle={`More custom items from ${category?.name || 'this collection'}`}
        products={related}
      />

      <RelatedProducts
        title="You Might Also Like"
        subtitle="Similar price range & popular picks"
        products={similar}
      />
    </div>
  );
}
