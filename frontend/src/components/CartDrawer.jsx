import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 50;
const TAX_RATE = 0.07;

export default function CartDrawer() {
  const { cart, isOpen, closeCart, updateQty, removeItem } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const delivery = cart.subtotal >= FREE_DELIVERY_THRESHOLD || cart.subtotal === 0 ? 0 : DELIVERY_FEE;
  const tax = +(cart.subtotal * TAX_RATE).toFixed(2);
  const total = +(cart.subtotal + delivery + tax).toFixed(2);

  function goToCheckout() {
    closeCart();
    navigate("/checkout");
  }

  return (
    <>
      <div className="drawer-backdrop" onClick={closeCart} />
      <aside className="cart-drawer" role="dialog" aria-label="Shopping cart">
        <button className="receipt__close" onClick={closeCart} aria-label="Close cart">
          ✕
        </button>

        {cart.items.length === 0 ? (
          <div className="cart-empty">
            <p>Your basket is empty.</p>
            <p style={{ fontSize: 13 }}>Add something fresh from today&rsquo;s harvest.</p>
          </div>
        ) : (
          <>
            <div className="receipt">
              <div className="receipt__header">
                <h2>Your Basket</h2>
                <p>Greenfield Market · Order Receipt</p>
              </div>

              {cart.items.map((line) => (
                <div className="receipt__line" key={line.productId}>
                  <div>
                    <span className="receipt__line-name">{line.product?.name}</span>
                    <span className="receipt__line-unit">${line.product?.price.toFixed(2)} / {line.product?.unit}</span>
                    <button
                      className="receipt__remove"
                      onClick={() => removeItem(line.productId)}
                    >
                      remove
                    </button>
                  </div>
                  <div className="qty-stepper">
                    <button
                      onClick={() => updateQty(line.productId, line.qty - 1)}
                      aria-label={`Decrease quantity of ${line.product?.name}`}
                    >
                      −
                    </button>
                    <span>{line.qty}</span>
                    <button
                      onClick={() => updateQty(line.productId, line.qty + 1)}
                      aria-label={`Increase quantity of ${line.product?.name}`}
                    >
                      +
                    </button>
                  </div>
                  <div className="receipt__line-total">${line.lineTotal.toFixed(2)}</div>
                </div>
              ))}

              <div className="receipt__totals">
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
                {cart.subtotal < FREE_DELIVERY_THRESHOLD && (
                  <p style={{ fontSize: 11, color: "var(--crate)", marginTop: 4 }}>
                    Add ${(FREE_DELIVERY_THRESHOLD - cart.subtotal).toFixed(2)} more for free delivery.
                  </p>
                )}
              </div>
            </div>
            <div className="receipt__tear" />
            <div className="cart-drawer__footer">
              <button className="checkout-button" onClick={goToCheckout}>
                Go to checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
