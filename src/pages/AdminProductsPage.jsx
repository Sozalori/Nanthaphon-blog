import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Banner } from "../components/Banner";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { Icon } from "../components/Icon";
import { deleteProduct, fetchAllProducts } from "../api/admin";

const PAGE_SIZE = 10;

const typeOptions = [
  { value: "singles", label: "Single card" },
  { value: "boosters", label: "Booster box" },
];
const categoryOptions = ["Rare", "Holo", "Uncommon", "Common"].map((value) => ({ value, label: value }));
const statusOptions = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
];

function statusOf(item) {
  return item.status || "published";
}

function typeLabel(item) {
  return item.type === "singles" ? "Single card" : "Booster box";
}

function Filter({ label, value, onChange, options }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="min-h-11 rounded-lg border border-shop-outline bg-shop-card px-3 text-label-lg font-label text-shop-text focus:border-shop-primary focus:outline-none"
    >
      <option value="">{label}: All</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function StockPill({ stock }) {
  let style = "bg-shop-primary-container text-shop-on-primary-container";
  let text = `${stock} in stock`;
  if (stock === 0) {
    style = "bg-red-100 text-red-800";
    text = "0 (Out of stock)";
  } else if (stock <= 3) {
    style = "bg-yellow-100 text-yellow-800";
    text = `${stock} left (Low)`;
  }
  return <span className={`inline-block rounded-full px-2 py-0.5 text-label-md font-label ${style}`}>{text}</span>;
}

function StatusPill({ status }) {
  const published = status === "published";
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-label-md font-label ${
        published ? "bg-green-100 text-green-800" : "bg-shop-card-high text-shop-text-variant"
      }`}
    >
      {published ? "Published" : "Draft"}
    </span>
  );
}

function RowActions({ item, onDelete }) {
  return (
    <div className="flex items-center gap-1">
      <Link
        to={`/admin/products/${item.type}/${item.id}/edit`}
        aria-label={`Edit ${item.name}`}
        className="flex size-9 items-center justify-center rounded-lg text-shop-text-variant hover:bg-shop-card-low hover:text-shop-primary"
      >
        <Icon name="edit" className="text-body-lg" />
      </Link>
      <button
        type="button"
        aria-label={`Delete ${item.name}`}
        onClick={() => onDelete(item)}
        className="flex size-9 items-center justify-center rounded-lg text-red-700 hover:bg-red-50"
      >
        <Icon name="delete" className="text-body-lg" />
      </button>
    </div>
  );
}

function ProductCell({ item }) {
  return (
    <div className="flex items-center gap-3">
      <img src={item.image} alt="" className="h-12 w-10 shrink-0 rounded-md bg-shop-card-high object-cover" />
      <div className="min-w-0">
        <p className="truncate text-label-lg font-label text-shop-text">{item.name}</p>
        <p className="font-mono text-label-md text-shop-text-variant">{item.set}</p>
      </div>
    </div>
  );
}

export function AdminProductsPage() {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(
    location.state?.message ? { variant: "success", text: location.state.message } : null
  );

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    fetchAllProducts()
      .then((all) => {
        if (!ignore) {
          setItems(all);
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
  }, [reloadKey]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [search, typeFilter, categoryFilter, statusFilter]);

  async function confirmDelete() {
    setBusy(true);
    try {
      await deleteProduct(toDelete.type, toDelete.id);
      setNotice({ variant: "success", text: "Product deleted" });
      setReloadKey(reloadKey + 1);
    } catch (error) {
      setNotice({ variant: "error", text: "Could not delete the product. Please try again." });
    }
    setBusy(false);
    setToDelete(null);
  }

  const keyword = search.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (typeFilter && item.type !== typeFilter) {
      return false;
    }
    if (categoryFilter && item.rarity !== categoryFilter) {
      return false;
    }
    if (statusFilter && statusOf(item) !== statusFilter) {
      return false;
    }
    if (keyword && !`${item.name} ${item.code} ${item.set}`.toLowerCase().includes(keyword)) {
      return false;
    }
    return true;
  });
  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Products</h1>
        <Link
          to="/admin/products/new"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-shop-primary px-5 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
        >
          <Icon name="add" className="text-body-lg" />
          Create product
        </Link>
      </div>

      {notice && (
        <div className="mt-4">
          <Banner variant={notice.variant}>{notice.text}</Banner>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-3 rounded-xl border border-shop-outline bg-shop-card p-3 md:flex-row md:items-center">
        <label className="relative block flex-1">
          <span className="sr-only">Search products</span>
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-body-lg text-shop-muted" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by product name or set code..."
            className="min-h-11 w-full rounded-full border border-shop-outline bg-shop-surface pr-4 pl-10 text-body-md text-shop-text placeholder:text-shop-muted focus:border-shop-primary focus:outline-none"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <Filter label="Type" value={typeFilter} onChange={setTypeFilter} options={typeOptions} />
          <Filter label="Category" value={categoryFilter} onChange={setCategoryFilter} options={categoryOptions} />
          <Filter label="Status" value={statusFilter} onChange={setStatusFilter} options={statusOptions} />
        </div>
      </div>

      <div className="mt-4">
        {status === "loading" && (
          <div className="flex flex-col gap-3">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex animate-pulse items-center gap-3 rounded-xl border border-shop-outline bg-shop-card p-3">
                <div className="h-12 w-10 rounded-md bg-shop-card-high" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/2 rounded bg-shop-card-high" />
                  <div className="h-3 w-1/4 rounded bg-shop-card-high" />
                </div>
              </div>
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-shop-outline bg-shop-card p-8 text-center">
            <p className="text-body-md text-shop-text-variant">Could not load products. Please check that the API is running.</p>
            <button
              type="button"
              onClick={() => setReloadKey(reloadKey + 1)}
              className="inline-flex min-h-11 items-center rounded-full bg-shop-primary px-5 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
            >
              Try again
            </button>
          </div>
        )}

        {status === "ready" && filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-shop-outline bg-shop-card p-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-shop-primary-container text-shop-primary">
              <Icon name="inventory_2" className="text-headline-md" />
            </span>
            <p className="text-label-lg font-label text-shop-text">No products found</p>
            <p className="text-body-md text-shop-text-variant">Create your first product or adjust your filters.</p>
          </div>
        )}

        {status === "ready" && filtered.length > 0 && (
          <>
            <div className="hidden overflow-hidden rounded-xl border border-shop-outline bg-shop-card md:block">
              <table className="w-full text-left text-body-md">
                <thead className="border-b border-shop-outline bg-shop-card-low text-label-md font-label text-shop-text-variant">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item) => (
                    <tr key={`${item.type}-${item.id}`} className="border-b border-shop-outline last:border-b-0">
                      <td className="px-4 py-3">
                        <ProductCell item={item} />
                      </td>
                      <td className="px-4 py-3 text-shop-text">{typeLabel(item)}</td>
                      <td className="px-4 py-3 text-shop-text">{item.rarity || "—"}</td>
                      <td className="px-4 py-3 font-label text-shop-text">฿{item.price.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <StockPill stock={item.stock} />
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill status={statusOf(item)} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end">
                          <RowActions item={item} onDelete={setToDelete} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="flex flex-col gap-3 md:hidden">
              {visible.map((item) => (
                <li key={`${item.type}-${item.id}`} className="rounded-xl border border-shop-outline bg-shop-card p-3">
                  <div className="flex items-start gap-3">
                    <img src={item.image} alt="" className="h-16 w-12 shrink-0 rounded-md bg-shop-card-high object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-label-lg font-label text-shop-text">{item.name}</p>
                        <StatusPill status={statusOf(item)} />
                      </div>
                      <p className="font-mono text-label-md text-shop-text-variant">
                        {item.set} · {typeLabel(item)}
                        {item.rarity ? ` · ${item.rarity}` : ""}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-label-lg font-label text-shop-text">฿{item.price.toLocaleString()}</span>
                          <StockPill stock={item.stock} />
                        </div>
                        <RowActions item={item} onDelete={setToDelete} />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {filtered.length > visibleCount && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
                  className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-8 text-label-lg font-label text-shop-text hover:border-shop-primary hover:text-shop-primary"
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(toDelete)}
        danger
        title="Delete product?"
        message={toDelete ? `${toDelete.name}. This action cannot be undone.` : ""}
        confirmLabel="Delete"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}