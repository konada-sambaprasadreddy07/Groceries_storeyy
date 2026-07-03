import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Toast from "./components/Toast.jsx";
import Home from "./pages/Home.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderConfirmation from "./pages/OrderConfirmation.jsx";

export default function App() {
  const [query, setQuery] = useState("");

  return (
    <CartProvider>
      <Header query={query} onQueryChange={setQuery} />
      <Routes>
        <Route path="/" element={<Home query={query} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:orderId" element={<OrderConfirmation />} />
      </Routes>
      <Footer />
      <CartDrawer />
      <Toast />
    </CartProvider>
  );
}
