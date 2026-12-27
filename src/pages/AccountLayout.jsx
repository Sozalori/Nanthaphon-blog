import { Navigate, NavLink, Outlet } from "react-router-dom";
import { Icon } from "../components/Icon";

const tabs = [
  { to: "/account/profile", label: "Profile", icon: "person" },
  { to: "/account/orders", label: "My orders", icon: "receipt_long" },
  { to: "/account/reset-password", label: "Reset password", icon: "lock_reset" },
];

export function AccountLayout({ currentUser }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 md:grid-cols-[18rem_1fr] md:py-12">
      <aside className="h-fit rounded-xl border border-shop-outline bg-shop-card p-3 md:p-4">
        <h2 className="hidden px-3 pb-2 font-display text-headline-md text-shop-text md:block">My account</h2>
        <nav className="flex gap-2 md:flex-col">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                `flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-label-lg font-label md:flex-none md:justify-start ${
                  isActive
                    ? "bg-shop-primary-container text-shop-on-primary-container"
                    : "text-shop-text hover:bg-shop-card-low"
                }`
              }
            >
              <Icon name={tab.icon} className="text-body-lg" />
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 rounded-xl border border-shop-outline bg-shop-card p-5 md:p-8">
        <Outlet />
      </div>
    </section>
  );
}