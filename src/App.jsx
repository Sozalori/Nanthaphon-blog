import { useState } from "react";
import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { shopInfo, navLinks, footerColumns, socials } from "./data/shop";

const page = "home";
const productId = 1;

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [search, setSearch] = useState("");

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

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-shop-surface font-body text-shop-text">
      <NavBar shopName={shopInfo.name} links={navLinks} cartCount={cartCount} search={search} onSearchChange={setSearch} />
      <main className="flex-1">
        {page === "home" && <HomePage search={search} onAddToCart={addToCart} />}
        {page === "product" && <ProductPage type="singles" productId={productId} />}
        {page === "cart" && <CartPage items={cartItems} />}
      </main>
      <Footer shopName={shopInfo.name} tagline={shopInfo.tagline} columns={footerColumns} socials={socials} />
    </div>
  );
}

export default App;