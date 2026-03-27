import { accessoryHighlights, reasons } from "../data";
import SectionTitle from "./SectionTitle";

export default function WhyChooseUs() {
  return (
    <section className="section section--why" id="why-us">
      <div className="why-layout">
        <div className="why-layout__sticky reveal">
          <SectionTitle
            eyebrow="Why choose us"
            title="A premium digital look for a practical local business"
            copy="The shop presentation focuses on trust, speed, and location clarity because those are the strongest conversion triggers for this category."
          />

          <div className="highlight-panel">
            <span className="eyebrow">Accessory highlights</span>
            <ul>
              {accessoryHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reason-grid">
          {reasons.map((reason, index) => (
            <article className="reason-card reveal" key={reason.title} style={{ transitionDelay: `${index * 90}ms` }}>
              <span>{`0${index + 1}`}</span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
