import { categories } from "../data";
import SectionTitle from "./SectionTitle";

export default function Categories() {
  return (
    <section className="section section--categories" id="categories">
      <SectionTitle
        eyebrow="Featured categories"
        title="A product mix local customers actually look for"
        copy="Inspired by stronger Pakistani electronics storefront patterns, but refined into a cleaner and more premium grid."
      />

      <div className="category-grid">
        {categories.map((item, index) => (
          <article
            className="category-card reveal"
            key={item.title}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            <span className="category-card__tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <a href="#contact">Ask in store</a>
          </article>
        ))}
      </div>
    </section>
  );
}
