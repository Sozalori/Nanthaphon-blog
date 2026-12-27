import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { SinglesPage } from "./pages/SinglesPage";
import { BoxesPage } from "./pages/BoxesPage";
import { ProductPage } from "./pages/ProductPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrderConfirmationPage } from "./pages/OrderConfirmationPage";
import { MyOrdersPage } from "./pages/MyOrdersPage";
import { AdminOrdersPage } from "./pages/AdminOrdersPage";
import { AdminNotificationsPage } from "./pages/AdminNotificationsPage";
import { AboutPage } from "./pages/AboutPage";
import { SignupPage } from "./pages/SignupPage";
import { LoginPage } from "./pages/LoginPage";
import { AccountLayout } from "./pages/AccountLayout";
import { ProfilePage } from "./pages/ProfilePage";
import { ResetPasswordPage } from "./pages/ResetPasswordPage";
import { AdminLayout } from "./pages/AdminLayout";
import { AdminProductsPage } from "./pages/AdminProductsPage";
import { ProductFormPage } from "./pages/ProductFormPage";
import { AdminSetsPage } from "./pages/AdminSetsPage";
import { AdminProfilePage, AdminResetPasswordPage } from "./pages/AdminAccountPages";
import { NotFoundPage } from "./pages/NotFoundPage";
import { categories } from "./data/shop";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cartItems");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      return [];
    }
  });
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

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

  function clearCart() {
    setCartItems([]);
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
        <Route path="/checkout" element={<CheckoutPage items={cartItems} currentUser={currentUser} onOrderPlaced={clearCart} />} />
        <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage currentUser={currentUser} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage onLogin={login} />} />
        <Route path="/account" element={<AccountLayout currentUser={currentUser} />}>
          <Route index element={<Navigate to="profile" replace />} />
          <Route path="profile" element={<ProfilePage currentUser={currentUser} onUpdateUser={login} />} />
          <Route path="orders" element={<MyOrdersPage currentUser={currentUser} />} />
          <Route path="reset-password" element={<ResetPasswordPage currentUser={currentUser} />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout currentUser={currentUser} onLogout={logout} />}>
        <Route index element={<Navigate to="products" replace />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="products/new" element={<ProductFormPage />} />
        <Route path="products/:type/:id/edit" element={<ProductFormPage />} />
        <Route path="sets" element={<AdminSetsPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="notifications" element={<AdminNotificationsPage />} />
        <Route path="profile" element={<AdminProfilePage currentUser={currentUser} onUpdateUser={login} />} />
        <Route path="reset-password" element={<AdminResetPasswordPage currentUser={currentUser} />} />
      </Route>
    </Routes>
  );
}

export default App;