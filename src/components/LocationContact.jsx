import { contactDetails, faqs } from "../data";
import SectionTitle from "./SectionTitle";

export default function LocationContact() {
  return (
    <>
      <section className="section section--location" id="location">
        <div className="location-layout">
          <div className="location-card reveal">
            <SectionTitle
              eyebrow="Visit the shop"
              title="Easy to find in Ghauri Town"
              copy="Local trust improves when the location is obvious, the contact is direct, and the next step feels simple."
            />

            <div className="location-meta">
              <div>
                <span>Address</span>
                <strong>{contactDetails.address}</strong>
              </div>
              <div>
                <span>Phone / WhatsApp</span>
                <strong>{contactDetails.phoneDisplay}</strong>
              </div>
              <div>
                <span>Visit style</span>
                <strong>{contactDetails.hours}</strong>
              </div>
            </div>

            <div className="location-actions">
              <a className="button" href={contactDetails.mapsHref} target="_blank" rel="noreferrer">
                Get Directions
              </a>
              <a className="button button--secondary" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp the Shop
              </a>
            </div>
          </div>

          <div className="map-card reveal">
            <div className="map-card__overlay">
              <span className="eyebrow">Store location</span>
              <h3>Shop #23, Ghauri Mobile Mall</h3>
              <p>Main Kalma Chowk, near Al-Falah Bank, Phase 4A Ghauri Town, Islamabad.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--faq">
        <SectionTitle
          eyebrow="FAQ"
          title="Quick answers for first-time visitors"
          align="center"
        />

        <div className="faq-grid">
          {faqs.map((item, index) => (
            <article className="faq-card reveal" key={item.question} style={{ transitionDelay: `${index * 70}ms` }}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--contact-cta" id="contact">
        <div className="contact-cta reveal">
          <span className="eyebrow">Contact</span>
          <h2>Need a charger, handsfree, case, or screen protector today?</h2>
          <p>Call now, message on WhatsApp, or head straight to the shop in Ghauri Mobile Mall.</p>

          <div className="contact-cta__actions">
            <a className="button" href={contactDetails.phoneHref}>
              Call {contactDetails.phoneDisplay}
            </a>
            <a className="button button--secondary" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
