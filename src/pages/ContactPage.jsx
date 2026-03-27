import { siteConfig } from "../data/content";

export default function ContactPage() {
  return (
    <section className="page-shell simple-page">
      <span className="eyebrow">Contact us</span>
      <h1>Need product guidance, stock confirmation, or order help?</h1>
      <div className="content-grid">
        <article className="info-card">
          <h2>Store contact</h2>
          <p><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></p>
          <p><a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
          <p>{siteConfig.email}</p>
        </article>
        <article className="info-card">
          <h2>Visit the shop</h2>
          <p>{siteConfig.address}</p>
          <p><a href={siteConfig.mapsHref} target="_blank" rel="noreferrer">Open in Google Maps</a></p>
        </article>
      </div>
    </section>
  );
}
