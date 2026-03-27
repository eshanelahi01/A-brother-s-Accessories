import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import { faqs, siteConfig, testimonials, trustBadges } from "../data/content";
import { getBestSellers, getFeaturedProducts, getNewArrivals, getProductsByCategory } from "../lib/catalog";

const priceBuckets = [
  "Under Rs. 1,000",
  "Rs. 1,000 - Rs. 2,500",
  "Rs. 2,500 - Rs. 5,000",
  "Rs. 5,000 - Rs. 10,000",
  "Rs. 10,000 & Above",
];

export default function HomePage() {
  const topSellers = getBestSellers().slice(0, 5);
  const newArrivals = getNewArrivals().slice(0, 5);
  const featured = getFeaturedProducts().slice(0, 5);
  const smartWatchProducts = getProductsByCategory("smart-watches").slice(0, 5);

  return (
    <>
      <section className="home-hero page-shell">
        <div className="hero-banner">
          <div className="hero-banner__content">
            <span className="eyebrow">Mobile accessories store in Islamabad</span>
            <h1>Trending accessories, daily deals, and trusted local shopping.</h1>
            <p>
              Explore chargers, earbuds, smart watches, power banks, covers, and everyday mobile essentials
              with Cash on Delivery and WhatsApp support.
            </p>
            <div className="hero-actions">
              <Link className="button button--primary" to="/shop">Shop Now</Link>
              <a className="button button--ghost" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip page-shell">
        {trustBadges.map((badge) => (
          <article key={badge} className="trust-card">
            <h3>{badge}</h3>
            <p>{badge === "Trusted Islamabad Store" ? siteConfig.locality : siteConfig.deliveryNote}</p>
          </article>
        ))}
      </section>

      <ProductGrid
        title="Top Sellers"
        subtitle="Our most loved picks by customers - trending and trusted."
        products={topSellers}
      />

      <ProductGrid
        title="New Arrivals"
        subtitle="Fresh picks, just landed - explore the newest accessory trends first."
        products={newArrivals}
      />

      <ProductGrid
        title="Smart Watches"
        subtitle="Popular wearables customers ask for most."
        products={smartWatchProducts}
      />

      <ProductGrid
        title="Featured Accessories"
        subtitle="Reliable daily-use accessories selected for fast browsing and easy buying."
        products={featured}
      />

      <section className="section-block section-block--light">
        <div className="section-copy section-copy--centered">
          <h2>Shop By Price</h2>
          <p>Find your perfect deal faster.</p>
        </div>
        <div className="price-bucket-grid">
          {priceBuckets.map((item) => (
            <Link key={item} className="price-bucket" to="/shop">{item}</Link>
          ))}
        </div>
      </section>

      <section className="section-block section-block--light">
        <div className="section-copy section-copy--centered">
          <h2>Why Customers Buy From Us</h2>
          <p>Fast responses, visible contact details, and easy checkout for local Pakistani buyers.</p>
        </div>
        <div className="feature-stack feature-stack--compact">
          <article>
            <strong>Express Delivery</strong>
            <p>Fast dispatch for in-stock accessories with confirmation before shipping.</p>
          </article>
          <article>
            <strong>Positive Feedback</strong>
            <p>Clear support and simple order flow help customers buy with confidence.</p>
          </article>
          <article>
            <strong>Easy Returns</strong>
            <p>Customer-first exchange guidance through phone and WhatsApp.</p>
          </article>
          <article>
            <strong>Cost Saving</strong>
            <p>Strong prices, regular sale items, and practical accessories people actually need.</p>
          </article>
        </div>
      </section>

      <section className="section-block section-block--light">
        <div className="section-copy section-copy--centered">
          <h2>Customer Reviews</h2>
          <p>What buyers around Islamabad appreciate about the experience.</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <p>"{testimonial.quote}"</p>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.location}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block section-block--light">
        <div className="section-copy section-copy--centered">
          <h2>Quick FAQs</h2>
        </div>
        <div className="faq-grid">
          {faqs.slice(0, 4).map((item) => (
            <article key={item.question} className="faq-card">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
