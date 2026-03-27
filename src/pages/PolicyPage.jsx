import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import { policies } from "../data/content";

export default function PolicyPage() {
  const { slug } = useParams();
  const policy = policies[slug];

  if (!policy) {
    return <EmptyState title="Policy not found" copy="This policy page is not available yet." />;
  }

  return (
    <section className="page-shell simple-page">
      <span className="eyebrow">Policy</span>
      <h1>{policy.title}</h1>
      <p>{policy.description}</p>
      <div className="info-card full-width-card">
        <ul className="policy-list">
          {policy.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <Link className="button button--ghost" to="/contact">Need clarification?</Link>
    </section>
  );
}
