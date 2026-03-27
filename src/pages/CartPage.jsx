import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import QuantityInput from "../components/QuantityInput";
import { useCart, useCartProducts } from "../context/CartContext";
import { formatCurrency } from "../lib/format";

export default function CartPage() {
  const { subtotal, deliveryFee, total, removeFromCart, updateQuantity } = useCart();
  const items = useCartProducts();

  if (!items.length) {
    return (
      <EmptyState
        title="Your cart is empty"
        copy="Browse chargers, cables, covers, and more to start your order."
        actionLabel="Continue Shopping"
        actionHref="/shop"
      />
    );
  }

  return (
    <section className="page-shell cart-layout">
      <div>
        <div className="page-intro compact">
          <span className="eyebrow">Cart</span>
          <h1>Review your items before checkout.</h1>
        </div>

        <div className="cart-list">
          {items.map((item) => (
            <article key={item.id} className="cart-item">
              <img className="cart-item__media" src={item.product?.image} alt={item.name} loading="lazy" />
              <div>
                <h3>{item.name}</h3>
                <p>{item.category.replace(/-/g, " ")}</p>
                <button className="text-link" type="button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
              <QuantityInput value={item.quantity} max={item.stock} onChange={(value) => updateQuantity(item.id, value)} />
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </article>
          ))}
        </div>
      </div>

      <aside className="summary-card sticky-card">
        <h2>Order summary</h2>
        <div className="summary-row"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
        <div className="summary-row"><span>Delivery</span><strong>{deliveryFee ? formatCurrency(deliveryFee) : "Free"}</strong></div>
        <div className="summary-row total"><span>Estimated total</span><strong>{formatCurrency(total)}</strong></div>
        <p>Cash on Delivery Available. We will confirm your order on phone or WhatsApp before dispatch.</p>
        <div className="stack-actions">
          <Link className="button button--primary" to="/checkout">Proceed to Checkout</Link>
          <Link className="button button--ghost" to="/shop">Continue Shopping</Link>
        </div>
      </aside>
    </section>
  );
}
