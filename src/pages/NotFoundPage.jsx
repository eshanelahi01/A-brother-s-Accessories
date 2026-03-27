import EmptyState from "../components/EmptyState";

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Page not found"
      copy="The page you are trying to access does not exist or may have been moved."
      actionHref="/"
      actionLabel="Back to Home"
    />
  );
}
