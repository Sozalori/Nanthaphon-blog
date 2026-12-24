import { Link } from "react-router-dom";

export function AuthButtons({ currentUser, onLogout }) {
  if (currentUser) {
    return (
      <div className="flex shrink-0 items-center gap-2">
        <span className="text-label-lg font-label text-shop-text">{currentUser.name}</span>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-4 text-label-lg font-label text-shop-text hover:border-shop-primary hover:text-shop-primary"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="flex shrink-0 items-center gap-2">
      <Link
        to="/login"
        className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-4 text-label-lg font-label text-shop-text hover:border-shop-primary hover:text-shop-primary"
      >
        Log in
      </Link>
      <Link
        to="/signup"
        className="inline-flex min-h-11 items-center rounded-full bg-shop-primary px-4 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
      >
        Sign up
      </Link>
    </div>
  );
}