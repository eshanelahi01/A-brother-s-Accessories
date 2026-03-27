import { featurePanels } from "../data";

export default function FeaturePanels() {
  return (
    <section className="section section--feature-panels">
      <div className="feature-panels">
        {featurePanels.map((panel, index) => (
          <article
            className="feature-panel reveal"
            key={panel.title}
            style={{ transitionDelay: `${index * 120}ms` }}
          >
            <span className="eyebrow">{panel.overline}</span>
            <h3>{panel.title}</h3>
            <p>{panel.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
