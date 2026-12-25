export function ConfirmDialog({ open, title, message, confirmLabel = "Confirm", danger = false, busy = false, onConfirm, onCancel }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div role="dialog" aria-modal="true" className="w-full max-w-md rounded-xl bg-shop-card p-6 shadow-lg">
        <h2 className="font-display text-headline-md text-shop-text">{title}</h2>
        <p className="mt-2 text-body-md text-shop-text-variant">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-5 text-label-lg font-label text-shop-text hover:border-shop-primary disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-label-lg font-label disabled:opacity-60 ${
              danger
                ? "bg-red-700 text-white hover:bg-red-800"
                : "bg-shop-primary text-shop-on-primary hover:bg-shop-primary-hover"
            }`}
          >
            {busy ? "Working..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}