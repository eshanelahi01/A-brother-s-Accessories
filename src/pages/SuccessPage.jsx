import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../lib/format";

export default function SuccessPage() {
  const { lastOrder } = useCart();

  if (!lastOrder) {
    return <EmptyState title="No recent order found" copy="Place an order first to see the success summary." actionHref="/shop" />;
  }

  return (
    <section className="page-shell success-card">
      <span className="eyebrow">Order placed successfully</span>
      <h1>Thank you. Your COD order is now received.</h1>
      <p>Order number: <strong>{lastOrder.orderNumber}</strong></p>
      <p>We will contact you on <strong>{lastOrder.customer.phone}</strong> to confirm before dispatch.</p>

      <div className="summary-card full-width-card">
        {lastOrder.items.map((item) => (
          <div key={item.id} className="summary-row">
            <span>{item.name} x {item.quantity}</span>
            <strong>{formatCurrency(item.price * item.quantity)}</strong>
          </div>
        ))}
        <div className="summary-row total">
          <span>Total payable on delivery</span>
          <strong>{formatCurrency(lastOrder.total)}</strong>
        </div>
      </div>

      <div className="hero-actions">
        <Link className="button button--primary" to="/shop">Continue Shopping</Link>
        <Link className="button button--ghost" to="/contact">Contact Support</Link>
      </div>
    </section>
  );
}
