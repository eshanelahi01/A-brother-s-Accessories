import { Link } from "react-router-dom";

export default function EmptyState({ title, copy, actionLabel = "Continue Shopping", actionHref = "/shop" }) {
  return (
    <section className="empty-state">
      <div>
        <h2>{title}</h2>
        <p>{copy}</p>
        <Link className="button button--primary" to={actionHref}>
          {actionLabel}
        </Link>
      </div>
    </section>
  );
}
