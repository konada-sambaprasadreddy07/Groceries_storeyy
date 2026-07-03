import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { api } from "../api/client.js";

const DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 50;
const TAX_RATE = 0.07;

export default function Checkout() {
  const { cart, cartId, refresh } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", address: "", notes: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const delivery = cart.subtotal >= FREE_DELIVERY_THRESHOLD || cart.subtotal === 0 ? 0 : DELIVERY_FEE;
  const tax = +(cart.subtotal * TAX_RATE).toFixed(2);
  const total = +(cart.subtotal + delivery + tax).toFixed(2);

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.address.trim()) {
      setError("Name and delivery address are required.");
      return;
    }
    setSubmitting(true);
    try {
      const { order } = await api.placeOrder(cartId, form);
      await refresh();
      navigate(`/order/${order.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.items.length === 0) {
    return (
      <section className="checkout">
        <div className="container">
          <h1>Checkout</h1>
          <p>Your basket is empty — add a few items before checking out.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout">
      <div className="container checkout__grid">
        <div>
          <h1>Delivery details</h1>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Jamie Rivera"
              />
            </div>
            <div className="field">
              <label htmlFor="address">Delivery address</label>
              <input
                id="address"
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="123 Orchard Lane, Springfield"
              />
            </div>
            <div className="field">
              <label htmlFor="notes">Delivery notes (optional)</label>
              <textarea
                id="notes"
                rows={3}
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Leave with the doorman, ring twice, etc."
              />
            </div>
            {error && <p className="form-error">{error}</p>}
            <button className="place-order-button" type="submit" disabled={submitting}>
              {submitting ? "Placing order..." : `Place order · $${total.toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h2>Order summary</h2>
          {cart.items.map((line) => (
            <div className="row" key={line.productId}>
              <span>{line.qty} × {line.product?.name}</span>
              <span>${line.lineTotal.toFixed(2)}</span>
            </div>
          ))}
          <hr style={{ border: "none", borderTop: "1px dashed var(--crate-light)", margin: "12px 0" }} />
          <div className="row">
            <span>Subtotal</span>
            <span>${cart.subtotal.toFixed(2)}</span>
          </div>
          <div className="row">
            <span>Delivery</span>
            <span>{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span>
          </div>
          <div className="row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="row row--total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
