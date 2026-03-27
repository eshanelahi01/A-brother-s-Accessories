import { useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import ShopPage from "./ShopPage";
import { getCategoryBySlug } from "../lib/catalog";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <EmptyState title="Category not found" copy="The category you are looking for is not available right now." />;
  }

  return <ShopPage initialCategory={category.slug} horizontalFilters />;
}

