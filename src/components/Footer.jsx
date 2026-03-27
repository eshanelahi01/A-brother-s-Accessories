import { Link } from "react-router-dom";
import { categories, siteConfig } from "../data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h3>{siteConfig.name}</h3>
          <p>Shop mobile accessories with COD-friendly ordering, WhatsApp support, and a trusted Islamabad store address.</p>
        </div>
        <div>
          <h4>Store</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </div>
        <div>
          <h4>Categories</h4>
          {categories.slice(0, 6).map((category) => (
            <Link key={category.slug} to={`/categories/${category.slug}`}>{category.name}</Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.mapsHref} target="_blank" rel="noreferrer">Find Us</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{siteConfig.address}</span>
        <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">WhatsApp Support</a>
      </div>
    </footer>
  );
}
