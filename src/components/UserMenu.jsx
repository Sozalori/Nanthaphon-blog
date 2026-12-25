import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export function UserMenu({ currentUser, onLogout }) {
  const [open, setOpen] = useState(false);
  const initials = currentUser.name.trim().slice(0, 2).toUpperCase();
  const firstName = currentUser.name.trim().split(" ")[0];
  const itemClass =
    "flex min-h-11 w-full items-center gap-2 px-3 text-left text-label-lg font-label text-shop-text hover:bg-shop-primary-container";

  function close() {
    setOpen(false);
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-shop-outline bg-shop-card pr-3 pl-1.5 hover:border-shop-primary"
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-shop-primary-container text-label-md font-label text-shop-on-primary-container">
          {initials}
        </span>
        <span className="hidden text-label-lg font-label text-shop-text sm:inline">{firstName}</span>
        <Icon name="expand_more" className="text-body-lg" />
      </button>

      {open && (
        <>
          <button type="button" aria-label="Close menu" onClick={close} className="fixed inset-0 z-40 cursor-default" />
          <div className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-xl border border-shop-outline bg-shop-card shadow-lg">
            <Link to="/account/profile" onClick={close} className={itemClass}>
              <Icon name="person" className="text-body-lg" />
              Profile
            </Link>
            <Link to="/account/reset-password" onClick={close} className={itemClass}>
              <Icon name="lock_reset" className="text-body-lg" />
              Reset password
            </Link>
            {currentUser.role === "admin" && (
              <Link to="/admin" onClick={close} className={itemClass}>
                <Icon name="admin_panel_settings" className="text-body-lg" />
                Admin panel
              </Link>
            )}
            <div className="border-t border-shop-outline" />
            <button
              type="button"
              onClick={() => {
                close();
                onLogout();
              }}
              className={itemClass}
            >
              <Icon name="logout" className="text-body-lg" />
              Log out
            </button>
          </div>
        </>
      )}
    </div>
  );
}