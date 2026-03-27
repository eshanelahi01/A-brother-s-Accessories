import { categories } from "../data/content";
import { products } from "../data/products";

export function getCategoryBySlug(slug) {
  return categories.find((item) => item.slug === slug);
}

export function getProductBySlug(slug) {
  return products.find((item) => item.slug === slug);
}

export function getProductsByCategory(categorySlug) {
  return products.filter((item) => item.category === categorySlug);
}

export function getFeaturedProducts() {
  return products.filter((item) => item.featured);
}

export function getBestSellers() {
  return products.filter((item) => item.isBestSeller);
}

export function getNewArrivals() {
  return products.filter((item) => item.isNew);
}

export function getRelatedProducts(product, limit = 4) {
  return products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, limit);
}

export function filterProducts(items, filters) {
  const keyword = filters.search.trim().toLowerCase();

  return items
    .filter((item) => {
      if (keyword) {
        const target = `${item.name} ${item.shortFeature} ${item.description}`.toLowerCase();
        if (!target.includes(keyword)) {
          return false;
        }
      }

      if (filters.category && item.category !== filters.category) {
        return false;
      }

      if (filters.inStockOnly && item.stock <= 0) {
        return false;
      }

      if (filters.saleOnly && !item.isSale) {
        return false;
      }

      if (item.price < filters.minPrice || item.price > filters.maxPrice) {
        return false;
      }

      return true;
    })
    .sort((left, right) => {
      switch (filters.sortBy) {
        case "price-asc":
          return left.price - right.price;
        case "price-desc":
          return right.price - left.price;
        case "newest":
          return Number(right.isNew) - Number(left.isNew);
        case "popularity":
        default:
          return right.rating * right.reviews - left.rating * left.reviews;
      }
    });
}
