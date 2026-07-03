import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/client.js";

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    api
      .getOrder(orderId)
      .then((data) => {
        setOrder(data.order);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [orderId]);

  if (status === "loading") {
    return (
      <section className="confirmation">
        <p>Fetching your order...</p>
      </section>
    );
  }

  if (status === "error" || !order) {
    return (
      <section className="confirmation">
        <div className="confirmation-card">
          <h1>Order not found</h1>
          <p>We couldn&rsquo;t find an order with id {orderId}.</p>
          <Link to="/">Back to the store</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="confirmation">
      <div className="confirmation-card">
        <div className="confirmation-card__seal">✓</div>
        <h1>Order confirmed</h1>
        <p className="confirmation-card__order-id">Order #{order.id}</p>
        <p>
          Thanks, {order.customer.name}. Your groceries are being packed and should arrive in
          about {order.etaMinutes} minutes at {order.customer.address}.
        </p>
        <p style={{ fontFamily: "var(--font-mono)", fontWeight: 700, marginTop: 16 }}>
          Total charged: ${order.total.toFixed(2)}
        </p>
        <Link to="/">Continue shopping</Link>
      </div>
    </section>
  );
}
