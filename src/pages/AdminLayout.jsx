import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation } from "react-router-dom";
import { Icon } from "../components/Icon";
import { shopInfo } from "../data/shop";
import { fetchUnreadCount } from "../api/notifications";

const items = [
  { to: "/admin/products", label: "Products", icon: "inventory_2" },
  { to: "/admin/orders", label: "Orders", icon: "receipt_long" },
  { to: "/admin/sets", label: "Sets", icon: "category" },
  { to: "/admin/notifications", label: "Notifications", icon: "notifications" },
  { to: "/admin/profile", label: "Profile", icon: "person" },
  { to: "/admin/reset-password", label: "Reset password", icon: "lock_reset" },
];

const itemClass =
  "flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-left text-label-lg font-label";

function Sidebar({ onNavigate, onLogout, unread }) {
  return (
    <div className="flex h-full flex-col bg-shop-card p-4">
      <div className="flex items-center gap-2.5 px-2 pb-4">
        <span className="flex size-9 items-center justify-center rounded-lg bg-shop-primary text-shop-on-primary">
          <Icon name="diamond" className="text-body-lg" />
        </span>
        <div className="leading-tight">
          <p className="font-display text-label-lg text-shop-text">{shopInfo.name}</p>
          <p className="text-label-md font-label text-shop-primary">Admin</p>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `${itemClass} ${
                isActive
                  ? "bg-shop-primary-container text-shop-on-primary-container"
                  : "text-shop-text hover:bg-shop-card-low"
              }`
            }
          >
            <Icon name={item.icon} className="text-body-lg" />
            {item.label}
            {item.to === "/admin/notifications" && unread > 0 && (
              <span className="ml-auto flex min-w-5 items-center justify-center rounded-full bg-shop-primary px-1.5 text-label-md font-label text-shop-on-primary">
                {unread}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-1 border-t border-shop-outline pt-3">
        <Link to="/" onClick={onNavigate} className={`${itemClass} text-shop-text hover:bg-shop-card-low`}>
          <Icon name="storefront" className="text-body-lg" />
          View shop
        </Link>
        <button type="button" onClick={onLogout} className={`${itemClass} text-red-700 hover:bg-red-50`}>
          <Icon name="logout" className="text-body-lg" />
          Log out
        </button>
      </div>
    </div>
  );
}

export function AdminLayout({ currentUser, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const location = useLocation();
  const isAdmin = Boolean(currentUser) && currentUser.role === "admin";

  useEffect(() => {
    if (!isAdmin) {
      return;
    }
    let ignore = false;
    fetchUnreadCount()
      .then((count) => {
        if (!ignore) {
          setUnread(count);
        }
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [isAdmin, location.pathname]);

  function refreshUnread() {
    fetchUnreadCount()
      .then(setUnread)
      .catch(() => {});
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  const initials = currentUser.name.trim().slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-shop-surface font-body text-shop-text md:grid md:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-shop-outline md:block">
        <Sidebar onLogout={onLogout} unread={unread} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="h-full w-64 border-r border-shop-outline shadow-lg">
            <Sidebar onNavigate={() => setMenuOpen(false)} onLogout={onLogout} unread={unread} />
          </div>
          <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="flex-1 bg-black/40" />
        </div>
      )}

      <div className="min-w-0">
        <header className="flex min-h-16 items-center justify-between border-b border-shop-outline bg-shop-card px-4 md:justify-end md:px-8">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex size-11 items-center justify-center rounded-lg hover:bg-shop-card-low md:hidden"
          >
            <Icon name="menu" className="text-headline-md" />
          </button>
          <span className="flex size-9 items-center justify-center rounded-full bg-shop-primary-container text-label-md font-label text-shop-on-primary-container">
            {initials}
          </span>
        </header>
        <main className="px-4 py-6 md:px-8">
          <Outlet context={{ refreshUnread }} />
        </main>
      </div>
    </div>
  );
}