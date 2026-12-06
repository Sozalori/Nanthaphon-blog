import { NavBar } from "./components/NavBar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { shopInfo, navLinks, cartSummary } from "./data/shop";

// เปลี่ยนคำนี้เป็น "home", "product" หรือ "cart" แล้วเซฟ จะเห็นหน้าเปลี่ยนทันที
const page = "home";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-shop-surface font-body text-shop-text">
      <NavBar shopName={shopInfo.name} links={navLinks} cartCount={cartSummary.itemCount} />
      <main className="flex-1">
        {page === "home" && <HomePage />}
        {page === "product" && <ProductPage />}
        {page === "cart" && <CartPage />}
      </main>
      <Footer shopName={shopInfo.name} links={navLinks} />
    </div>
  );
}

export default App;