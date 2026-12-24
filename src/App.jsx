import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SinglesPage } from "./pages/SinglesPage";
import { BoxesPage } from "./pages/BoxesPage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { AboutPage } from "./pages/AboutPage";
import { SignupPage } from "./pages/SignupPage";
import { LoginPage } from "./pages/LoginPage";
import { AccountLayout } from "./pages/AccountLayout";
import { ProfilePage } from "./pages/ProfilePage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { categories } from "./data/shop";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });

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

  function login(user) {
    const safeUser = { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role };
    setCurrentUser(safeUser);
    localStorage.setItem("currentUser", JSON.stringify(safeUser));
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Routes>
      <Route element={<Layout cartCount={cartCount} currentUser={currentUser} onLogout={logout} />}>
        <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
        <Route path="/singles" element={<SinglesPage categories={categories} onAddToCart={addToCart} />} />
        <Route path="/boxes" element={<BoxesPage onAddToCart={addToCart} />} />
        <Route path="/singles/:productId" element={<ProductPage type="singles" onAddToCart={addToCart} />} />
        <Route path="/boxes/:productId" element={<ProductPage type="boosters" onAddToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage items={cartItems} onRemove={removeFromCart} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage onLogin={login} />} />
        <Route path="/account" element={<AccountLayout currentUser={currentUser} />}>
          <Route index element={<Navigate to="profile" replace />} />
          <Route path="profile" element={<ProfilePage currentUser={currentUser} onUpdateUser={login} />} />
          <Route path="reset-password" element={<ResetPasswordPage currentUser={currentUser} />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;