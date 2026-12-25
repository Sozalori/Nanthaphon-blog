import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { NavBar } from "./NavBar";
import { GameBar } from "./GameBar";
import { Footer } from "./Footer";
import { shopInfo, navLinks, footerColumns, socials } from "../data/shop";

export function Layout({ cartCount, currentUser, onLogout }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-shop-surface font-body text-shop-text">
      <NavBar shopName={shopInfo.name} links={navLinks} cartCount={cartCount} currentUser={currentUser} onLogout={onLogout} />
      <GameBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer shopName={shopInfo.name} tagline={shopInfo.tagline} columns={footerColumns} socials={socials} />
    </div>
  );
}