import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SinglesPage } from "./pages/SinglesPage";
import { BoxesPage } from "./pages/BoxesPage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { AboutPage } from "./pages/AboutPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { categories } from "./data/shop";

function App() {
  const [cartItems, setCartItems] = useState([]);

  function addToCart(product, quantity) {
    const existing = cartItems.find((item) => item.product.code === product.code);
    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.product.code === product.code
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { product, quantity }]);
    }
  }

  function removeFromCart(code) {
    setCartItems(cartItems.filter((item) => item.product.code !== code));
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Routes>
      <Route element={<Layout cartCount={cartCount} />}>
        <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
        <Route path="/singles" element={<SinglesPage categories={categories} onAddToCart={addToCart} />} />
        <Route path="/boxes" element={<BoxesPage onAddToCart={addToCart} />} />
        <Route path="/singles/:productId" element={<ProductPage type="singles" />} />
        <Route path="/boxes/:productId" element={<ProductPage type="boosters" />} />
        <Route path="/cart" element={<CartPage items={cartItems} onRemove={removeFromCart} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;