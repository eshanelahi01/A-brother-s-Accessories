import { faqs } from "../data/content";

export default function FaqPage() {
  return (
    <section className="page-shell simple-page">
      <span className="eyebrow">FAQs</span>
      <h1>Answers that help customers order with confidence.</h1>
      <div className="faq-grid">
        {faqs.map((item) => (
          <article key={item.question} className="faq-card">
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
