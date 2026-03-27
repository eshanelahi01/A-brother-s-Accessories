import { Link } from "react-router-dom";
import { siteConfig } from "../data/content";

export default function AboutPage() {
  return (
    <section className="page-shell simple-page">
      <span className="eyebrow">About us</span>
      <h1>A trusted local shop with a more modern online buying experience.</h1>
      <p>
        A Brother’s Mobiles & Accessories serves customers from Ghouri Mobile Mall, Islamabad with
        practical mobile accessories, clear support, and a straightforward buying style.
      </p>
      <div className="content-grid">
        <article className="info-card">
          <h2>What we focus on</h2>
          <p>Chargers, cables, covers, screen protectors, earbuds, power banks, and everyday mobile essentials that customers actually ask for.</p>
        </article>
        <article className="info-card">
          <h2>Why this store experience works</h2>
          <p>Visible contact details, COD clarity, delivery messaging, and a real shop address reduce hesitation for Pakistani online buyers.</p>
        </article>
      </div>
      <Link className="button button--primary" to="/shop">Start Shopping</Link>
      <p>{siteConfig.address}</p>
    </section>
  );
}
