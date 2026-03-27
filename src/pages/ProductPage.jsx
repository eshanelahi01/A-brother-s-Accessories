import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs";
import EmptyState from "../components/EmptyState";
import ProductGrid from "../components/ProductGrid";
import QuantityInput from "../components/QuantityInput";
import { useCart } from "../context/CartContext";
import { getProductBySlug, getRelatedProducts } from "../lib/catalog";
import { formatCurrency, formatRating } from "../lib/format";

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  const relatedProducts = useMemo(() => (product ? getRelatedProducts(product) : []), [product]);

  if (!product) {
    return <EmptyState title="Product not found" copy="The product you want to view is no longer available." />;
  }

  function handleAddToCart() {
    addToCart(product, quantity);
  }

  function handleBuyNow() {
    addToCart(product, quantity);
    navigate("/checkout");
  }

  return (
    <section className="page-shell product-page">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.name },
        ]}
      />

      <div className="product-layout">
        <div>
          <div className="product-gallery">
            <img src={product.gallery[activeImage]} alt={product.name} />
          </div>
          <div className="gallery-strip">
            {product.gallery.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                className={`gallery-thumb ${activeImage === index ? "is-active" : ""}`}
                onClick={() => setActiveImage(index)}
              >
                <img src={image} alt={`${product.name} view ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-summary">
          <span className="eyebrow">{product.category.replace(/-/g, " ")}</span>
          <h1>{product.name}</h1>
          <div className="rating-row">
            <span>{formatRating(product.rating)} / 5</span>
            <small>{product.reviews} customer reviews</small>
            <strong>{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</strong>
          </div>
          <div className="price-row product-price-row">
            <strong>{formatCurrency(product.price)}</strong>
            {product.oldPrice ? <s>{formatCurrency(product.oldPrice)}</s> : null}
          </div>
          <p>{product.description}</p>

          <div className="purchase-box">
            <QuantityInput value={quantity} max={product.stock} onChange={setQuantity} />
            <button className="button button--primary" type="button" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="button button--ghost" type="button" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
          <Link className="demo-flow-link" to="/cart">Go to Cart and Checkout Demo</Link>

          <div className="details-grid">
            <article>
              <h3>Key features</h3>
              <ul>
                {product.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Compatibility</h3>
              <p>{product.compatibility}</p>
              <h3>Delivery info</h3>
              <p>{product.delivery}</p>
              <p>Cash on Delivery available.</p>
            </article>
          </div>

          <div className="share-row">
            <span>Share</span>
            <a href={`https://wa.me/?text=${encodeURIComponent(`Check this out: ${window.location.href}`)}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <Link to="/contact">Need help?</Link>
          </div>
        </div>
      </div>

      <section className="section-block">
        <div className="section-copy">
          <h2>Customer review preview</h2>
          <p>Review system UI placeholder, ready for future backend integration.</p>
        </div>
        <div className="testimonial-grid">
          <article className="testimonial-card">
            <p>“Good product quality and easy ordering process.”</p>
            <strong>Verified buyer</strong>
          </article>
          <article className="testimonial-card">
            <p>“The WhatsApp confirmation made the order feel secure.”</p>
            <strong>Islamabad customer</strong>
          </article>
        </div>
      </section>

      <ProductGrid
        title="Related products"
        subtitle="Similar picks from the same category."
        products={relatedProducts}
      />
    </section>
  );
}
