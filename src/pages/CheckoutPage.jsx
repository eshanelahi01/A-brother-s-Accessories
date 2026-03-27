import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import { useCart, useCartProducts } from "../context/CartContext";
import { siteConfig } from "../data/content";
import { buildOrderNumber, formatCurrency, sanitizeInput } from "../lib/format";

const defaultErrors = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { checkoutDraft, completeOrder, deliveryFee, saveCheckoutDraft, subtotal, total } = useCart();
  const items = useCartProducts();
  const [form, setForm] = useState(checkoutDraft);
  const [errors, setErrors] = useState(defaultErrors);

  const hasItems = useMemo(() => items.length > 0, [items.length]);

  if (!hasItems) {
    return <EmptyState title="No items to checkout" copy="Your cart is empty right now. Add products before placing an order." actionHref="/shop" />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: sanitizeInput(value) }));
  }

  function validate() {
    const nextErrors = { ...defaultErrors };
    if (form.fullName.length < 3) nextErrors.fullName = "Please enter your full name.";
    if (!/^0\d{10}$/.test(form.phone)) nextErrors.phone = "Enter a valid Pakistani mobile number.";
    if (form.address.length < 12) nextErrors.address = "Please enter a complete delivery address.";
    if (form.city.length < 2) nextErrors.city = "Please enter your city.";
    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    saveCheckoutDraft(form);

    const order = {
      orderNumber: buildOrderNumber(),
      customer: form,
      paymentMethod: "Cash on Delivery",
      items,
      subtotal,
      deliveryFee,
      total,
      placedAt: new Date().toISOString(),
    };

    completeOrder(order);
    navigate("/order-success");
  }

  return (
    <section className="page-shell cart-layout">
      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <div className="page-intro compact">
          <span className="eyebrow">Checkout</span>
          <h1>Complete your order with Cash on Delivery.</h1>
        </div>

        <div className="form-grid">
          <label>
            Full name
            <input name="fullName" value={form.fullName} onChange={handleChange} required />
            {errors.fullName ? <small className="error-text">{errors.fullName}</small> : null}
          </label>
          <label>
            Phone number
            <input name="phone" value={form.phone} onChange={handleChange} required inputMode="numeric" />
            {errors.phone ? <small className="error-text">{errors.phone}</small> : null}
          </label>
          <label>
            Alternate phone
            <input name="altPhone" value={form.altPhone} onChange={handleChange} inputMode="numeric" />
          </label>
          <label>
            City
            <input name="city" value={form.city} onChange={handleChange} required />
            {errors.city ? <small className="error-text">{errors.city}</small> : null}
          </label>
          <label className="full-width">
            Complete address
            <textarea name="address" rows="4" value={form.address} onChange={handleChange} required />
            {errors.address ? <small className="error-text">{errors.address}</small> : null}
          </label>
          <label>
            Area / landmark
            <input name="landmark" value={form.landmark} onChange={handleChange} />
          </label>
          <label>
            Order notes
            <input name="notes" value={form.notes} onChange={handleChange} />
          </label>
        </div>

        <div className="cod-card">
          <strong>Cash on Delivery Available</strong>
          <p>We will confirm your order on phone/WhatsApp before dispatch.</p>
        </div>

        <button className="button button--primary" type="submit">Place COD Order</button>
      </form>

      <aside className="summary-card sticky-card">
        <h2>Order summary</h2>
        {items.map((item) => (
          <div key={item.id} className="summary-row">
            <span>{item.name} x {item.quantity}</span>
            <strong>{formatCurrency(item.price * item.quantity)}</strong>
          </div>
        ))}
        <div className="summary-row"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
        <div className="summary-row"><span>Delivery</span><strong>{deliveryFee ? formatCurrency(deliveryFee) : "Free"}</strong></div>
        <div className="summary-row total"><span>Total</span><strong>{formatCurrency(total)}</strong></div>
        <p>{siteConfig.deliveryNote}</p>
      </aside>
    </section>
  );
}
