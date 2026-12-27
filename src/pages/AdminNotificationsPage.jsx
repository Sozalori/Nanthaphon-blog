import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { Banner } from "../components/Banner";
import { Icon } from "../components/Icon";
import { fetchNotifications, markAllRead, markRead } from "../api/notifications";
import { timeAgo } from "../utils/format";

const typeStyle = {
  low_stock: { icon: "warning", circle: "bg-yellow-100 text-yellow-800" },
  out_of_stock: { icon: "remove_shopping_cart", circle: "bg-red-100 text-red-700" },
  new_member: { icon: "person_add", circle: "bg-shop-primary-container text-shop-on-primary-container" },
  new_order: { icon: "receipt_long", circle: "bg-shop-success-container text-green-800" },
};

export function AdminNotificationsPage() {
  const { refreshUnread } = useOutletContext();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reload, setReload] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    fetchNotifications()
      .then((data) => {
        if (!ignore) {
          setNotifications(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!ignore) {
          setStatus("error");
        }
      });
    return () => {
      ignore = true;
    };
  }, [reload]);

  const unreadCount = notifications.filter((item) => !item.read).length;

  async function handleMarkAll() {
    setBusy(true);
    setError("");
    try {
      await markAllRead(notifications);
      setNotifications(notifications.map((item) => ({ ...item, read: true })));
      refreshUnread();
    } catch (err) {
      setError("Could not mark notifications as read. Please try again.");
    }
    setBusy(false);
  }

  async function handleOpen(item) {
    setError("");
    try {
      if (!item.read) {
        await markRead(item.id);
        setNotifications(notifications.map((entry) => (entry.id === item.id ? { ...entry, read: true } : entry)));
        refreshUnread();
      }
      if (item.link) {
        navigate(item.link);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-shop-text">Notifications</h1>
        <button
          type="button"
          onClick={handleMarkAll}
          disabled={busy || unreadCount === 0}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-shop-outline bg-white px-5 text-sm font-semibold text-shop-text hover:bg-shop-card-low disabled:opacity-60"
        >
          <Icon name="done_all" className="text-xl" />
          Mark all as read
        </button>
      </div>

      {error && <Banner variant="error">{error}</Banner>}

      {status === "loading" && (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-16 animate-pulse rounded-xl bg-shop-card-high" />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-red-300 bg-white p-6 text-center">
          <p className="text-sm text-shop-text">Could not load notifications. Is the API running?</p>
          <button
            type="button"
            onClick={() => setReload(reload + 1)}
            className="mt-3 rounded-full border border-shop-outline px-4 py-2 text-sm font-semibold hover:bg-shop-card-low"
          >
            Try again
          </button>
        </div>
      )}

      {status === "ready" && notifications.length === 0 && (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-shop-outline bg-white p-10 text-center">
          <Icon name="notifications_paused" className="text-4xl text-shop-muted" />
          <p className="mt-2 font-semibold text-shop-text">No notifications yet</p>
          <p className="text-sm text-shop-text-variant">New orders and low-stock alerts will appear here.</p>
        </div>
      )}

      {status === "ready" && notifications.length > 0 && (
        <ul className="overflow-hidden rounded-xl border border-shop-outline bg-white">
          {notifications.map((item) => {
            const style = typeStyle[item.type] || typeStyle.new_order;
            return (
              <li
                key={item.id}
                className={`flex items-center gap-4 border-b border-shop-outline px-5 py-4 last:border-b-0 ${
                  item.read ? "" : "bg-shop-surface"
                }`}
              >
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${style.circle}`}>
                  <Icon name={style.icon} className="text-xl" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm text-shop-text ${item.read ? "" : "font-semibold"}`}>{item.message}</p>
                  <p className="text-xs text-shop-text-variant">{timeAgo(item.createdAt)}</p>
                </div>
                {!item.read && <span aria-label="Unread" className="size-2.5 shrink-0 rounded-full bg-shop-primary" />}
                {(item.link || !item.read) && (
                  <button
                    type="button"
                    onClick={() => handleOpen(item)}
                    className="shrink-0 text-sm font-semibold text-shop-primary hover:underline"
                  >
                    {item.link ? "View" : "Mark read"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {status === "ready" && notifications.length > 0 && unreadCount === 0 && (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-shop-outline bg-white p-8 text-center">
          <Icon name="notifications_paused" className="text-4xl text-shop-muted" />
          <p className="mt-2 font-semibold text-shop-text">You're all caught up</p>
          <p className="text-sm text-shop-text-variant">No unread alerts right now.</p>
        </div>
      )}
    </div>
  );
}