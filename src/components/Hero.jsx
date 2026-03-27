import { contactDetails, navItems, trustPoints } from "../data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="A Brother's Mobiles & Accessories home">
          <span className="brand__mark">AB</span>
          <span className="brand__text">
            <strong>A Brother's Mobiles</strong>
            <small>& Accessories</small>
          </span>
        </a>

        <nav className="nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="button button--ghost" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>

      <div className="hero__content reveal">
        <div className="hero__copy">
          <span className="eyebrow">Islamabad mobile accessories store</span>
          <h1>Trusted accessories. Faster decisions. A sharper local shop experience.</h1>
          <p>
            Chargers, earphones, cases, screen protectors, and everyday mobile essentials from a
            trusted shop in Ghauri Town.
          </p>

          <div className="hero__actions">
            <a className="button" href={contactDetails.phoneHref}>
              Call Now
            </a>
            <a className="button button--secondary" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp Now
            </a>
          </div>

          <ul className="hero__trust">
            {trustPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="orb orb--cyan" />
          <div className="orb orb--amber" />
          <div className="device-stage">
            <div className="device-card device-card--front">
              <span>FAST POWER</span>
              <strong>Chargers</strong>
            </div>
            <div className="device-card device-card--mid">
              <span>CLEAR SOUND</span>
              <strong>Handsfree</strong>
            </div>
            <div className="device-card device-card--back">
              <span>DAILY PROTECTION</span>
              <strong>Covers</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__metrics reveal">
        <div>
          <span>Location</span>
          <strong>{contactDetails.locality}</strong>
        </div>
        <div>
          <span>Buying style</span>
          <strong>Walk-in friendly, mobile-first contact</strong>
        </div>
        <div>
          <span>Best for</span>
          <strong>Budget to mid-range accessory buyers</strong>
        </div>
      </div>
    </section>
  );
}
