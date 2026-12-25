import { ProfilePage } from "./ProfilePage";
import { ResetPasswordPage } from "./ResetPasswordPage";

const cardClass = "mx-auto max-w-3xl rounded-xl border border-shop-outline bg-shop-card p-5 md:p-8";

export function AdminProfilePage({ currentUser, onUpdateUser }) {
  return (
    <div className={cardClass}>
      <ProfilePage currentUser={currentUser} onUpdateUser={onUpdateUser} />
    </div>
  );
}

export function AdminResetPasswordPage({ currentUser }) {
  return (
    <div className={cardClass}>
      <ResetPasswordPage currentUser={currentUser} />
    </div>
  );
}