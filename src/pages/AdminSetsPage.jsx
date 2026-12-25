import { useEffect, useState } from "react";
import { Icon } from "../components/Icon";
import { games } from "../data/games";
import { fetchSets, fetchSetCounts, setCodeTaken, createSet, updateSet, deleteSet } from "../api/sets";

const emptyForm = { code: "", name: "", game: games[0].slug, releaseDate: "" };

const inputClass =
  "h-11 w-full rounded-lg border border-shop-outline bg-white px-3 text-sm text-shop-text outline-none focus:border-shop-primary disabled:bg-shop-card-low disabled:text-shop-muted";

function gameName(slug) {
  const game = games.find((g) => g.slug === slug);
  return game ? game.name : slug;
}

function countLabel(n) {
  return `${n} ${n === 1 ? "product" : "products"}`;
}

export function AdminSetsPage() {
  const [sets, setSets] = useState([]);
  const [counts, setCounts] = useState({});
  const [status, setStatus] = useState("loading");
  const [reload, setReload] = useState(0);
  const [search, setSearch] = useState("");
  const [gameFilter, setGameFilter] = useState("");
  const [message, setMessage] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSet, setEditingSet] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    Promise.all([fetchSets(), fetchSetCounts()])
      .then(([setList, countMap]) => {
        if (ignore) return;
        setSets(setList);
        setCounts(countMap);
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [reload]);

  function openCreate() {
    setEditingSet(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditingSet(item);
    setForm({
      code: item.code,
      name: item.name,
      game: item.game,
      releaseDate: item.releaseDate || "",
    });
    setErrors({});
    setModalOpen(true);
  }

  function handleChange(field, value) {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: "", form: "" });
  }

  async function handleSave(e) {
    e.preventDefault();
    const code = form.code.trim().toUpperCase();
    const name = form.name.trim();
    const nextErrors = {};
    if (!code) nextErrors.code = "Set code is required";
    if (!name) nextErrors.name = "Set name is required";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSaving(true);
    try {
      if (!editingSet && (await setCodeTaken(code))) {
        setErrors({ code: "This set code already exists" });
        setSaving(false);
        return;
      }
      const data = { code, name, game: form.game, releaseDate: form.releaseDate };
      if (editingSet) {
        await updateSet(editingSet.id, data);
        setMessage("Set updated");
      } else {
        await createSet(data);
        setMessage("Set created successfully");
      }
      setModalOpen(false);
      setReload(reload + 1);
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    }
    setSaving(false);
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteSet(toDelete.id);
      setToDelete(null);
      setMessage("Set deleted");
      setReload(reload + 1);
    } catch {
      setDeleteError("Could not delete the set. Please try again.");
    }
    setDeleting(false);
  }

  const keyword = search.trim().toLowerCase();
  const visible = sets.filter(
    (item) =>
      (!gameFilter || item.game === gameFilter) &&
      (!keyword ||
        item.code.toLowerCase().includes(keyword) ||
        item.name.toLowerCase().includes(keyword))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold text-shop-text">Sets</h1>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-shop-primary px-5 text-sm font-semibold text-shop-on-primary hover:bg-shop-primary-hover"
        >
          <Icon name="add" className="text-xl" />
          Create set
        </button>
      </div>

      {message && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-lg border border-green-300 bg-shop-success-container px-4 py-3 text-sm font-medium text-shop-text"
        >
          <span className="flex items-center gap-2">
            <Icon name="check_circle" className="text-xl text-green-700" />
            {message}
          </span>
          <button type="button" aria-label="Close message" onClick={() => setMessage("")}>
            <Icon name="close" className="text-xl" />
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3 rounded-xl border border-shop-outline bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xl text-shop-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by code or name..."
            className="h-11 w-full rounded-full border border-shop-outline bg-white pl-10 pr-4 text-sm outline-none focus:border-shop-primary"
          />
        </div>
        <select
          value={gameFilter}
          onChange={(e) => setGameFilter(e.target.value)}
          className="h-11 rounded-full border border-shop-outline bg-white px-4 text-sm outline-none focus:border-shop-primary"
        >
          <option value="">All games</option>
          {games.map((g) => (
            <option key={g.slug} value={g.slug}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-16 animate-pulse rounded-xl bg-shop-card-high" />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-red-300 bg-white p-6 text-center">
          <p className="text-sm text-shop-text">Could not load sets. Is the API running?</p>
          <button
            type="button"
            onClick={() => setReload(reload + 1)}
            className="mt-3 rounded-full border border-shop-outline px-4 py-2 text-sm font-semibold hover:bg-shop-card-low"
          >
            Try again
          </button>
        </div>
      )}

      {status === "ready" && sets.length === 0 && (
        <div className="rounded-xl border border-dashed border-shop-outline bg-white p-10 text-center">
          <Icon name="category" className="text-4xl text-shop-muted" />
          <p className="mt-2 font-semibold text-shop-text">No sets yet</p>
          <p className="text-sm text-shop-text-variant">
            Create your first set to organize singles and boxes.
          </p>
        </div>
      )}

      {status === "ready" && sets.length > 0 && visible.length === 0 && (
        <div className="rounded-xl border border-dashed border-shop-outline bg-white p-10 text-center">
          <Icon name="search_off" className="text-4xl text-shop-muted" />
          <p className="mt-2 font-semibold text-shop-text">No sets match your search</p>
          <p className="text-sm text-shop-text-variant">Try another keyword or clear your filters.</p>
        </div>
      )}

      {status === "ready" && visible.length > 0 && (
        <>
          <div className="hidden overflow-hidden rounded-xl border border-shop-outline bg-white md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-shop-card-low text-xs text-shop-text-variant">
                <tr>
                  <th className="px-5 py-3 font-semibold">Code</th>
                  <th className="px-5 py-3 font-semibold">Set name</th>
                  <th className="px-5 py-3 font-semibold">Game</th>
                  <th className="px-5 py-3 font-semibold">Release date</th>
                  <th className="px-5 py-3 font-semibold">Products</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((item) => (
                  <tr key={item.id} className="border-t border-shop-outline">
                    <td className="px-5 py-4 font-mono font-semibold text-shop-text">{item.code}</td>
                    <td className="px-5 py-4 text-shop-text">{item.name}</td>
                    <td className="px-5 py-4 text-shop-text-variant">{gameName(item.game)}</td>
                    <td className="px-5 py-4 text-shop-text-variant">{item.releaseDate || "-"}</td>
                    <td className="px-5 py-4 text-shop-text-variant">
                      {countLabel(counts[item.code] || 0)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          type="button"
                          aria-label={`Edit ${item.code}`}
                          onClick={() => openEdit(item)}
                          className="grid size-9 place-items-center rounded-full text-shop-text-variant hover:bg-shop-card-low"
                        >
                          <Icon name="edit" className="text-xl" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${item.code}`}
                          onClick={() => {
                            setDeleteError("");
                            setToDelete(item);
                          }}
                          className="grid size-9 place-items-center rounded-full text-red-700 hover:bg-red-50"
                        >
                          <Icon name="delete" className="text-xl" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {visible.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-shop-outline bg-white p-4"
              >
                <div className="min-w-0">
                  <p className="font-mono text-sm font-semibold text-shop-text">{item.code}</p>
                  <p className="truncate text-sm text-shop-text">{item.name}</p>
                  <p className="text-xs text-shop-text-variant">
                    {gameName(item.game)} · {countLabel(counts[item.code] || 0)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    aria-label={`Edit ${item.code}`}
                    onClick={() => openEdit(item)}
                    className="grid size-9 place-items-center rounded-full text-shop-text-variant hover:bg-shop-card-low"
                  >
                    <Icon name="edit" className="text-xl" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.code}`}
                    onClick={() => {
                      setDeleteError("");
                      setToDelete(item);
                    }}
                    className="grid size-9 place-items-center rounded-full text-red-700 hover:bg-red-50"
                  >
                    <Icon name="delete" className="text-xl" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSave}
            noValidate
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl"
          >
            <h2 className="font-display text-xl font-bold text-shop-text">
              {editingSet ? "Edit set" : "Create set"}
            </h2>

            <div>
              <label htmlFor="set-code" className="mb-1 block text-sm font-medium text-shop-text">
                Set code
              </label>
              <input
                id="set-code"
                value={form.code}
                disabled={Boolean(editingSet)}
                onChange={(e) => handleChange("code", e.target.value)}
                placeholder="e.g. DZ-BT17"
                className={`${inputClass} ${errors.code ? "border-red-600" : ""}`}
              />
              {errors.code && <p className="mt-1 text-sm text-red-700">{errors.code}</p>}
              {editingSet && (
                <p className="mt-1 text-xs text-shop-muted">
                  The code cannot be changed because products use it.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="set-name" className="mb-1 block text-sm font-medium text-shop-text">
                Set name
              </label>
              <input
                id="set-name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="[Set name]"
                className={`${inputClass} ${errors.name ? "border-red-600" : ""}`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-700">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="set-game" className="mb-1 block text-sm font-medium text-shop-text">
                Game
              </label>
              <select
                id="set-game"
                value={form.game}
                onChange={(e) => handleChange("game", e.target.value)}
                className={inputClass}
              >
                {games.map((g) => (
                  <option key={g.slug} value={g.slug}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="set-date" className="mb-1 block text-sm font-medium text-shop-text">
                Release date (optional)
              </label>
              <input
                id="set-date"
                type="date"
                value={form.releaseDate}
                onChange={(e) => handleChange("releaseDate", e.target.value)}
                className={inputClass}
              />
            </div>

            {errors.form && <p className="text-sm text-red-700">{errors.form}</p>}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-11 rounded-full border border-shop-outline px-5 text-sm font-semibold hover:bg-shop-card-low"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="h-11 rounded-full bg-shop-primary px-5 text-sm font-semibold text-shop-on-primary hover:bg-shop-primary-hover disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save set"}
              </button>
            </div>
          </form>
        </div>
      )}

      {toDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-shop-text">
              <Icon name="warning" className="text-2xl text-red-700" />
              Delete set?
            </h2>
            <p className="text-sm text-shop-text-variant">
              {(counts[toDelete.code] || 0) > 0
                ? `${countLabel(counts[toDelete.code])} still use ${toDelete.code}. They will stay in the shop, but this set will no longer be in the list.`
                : `${toDelete.code} has no products. This cannot be undone.`}
            </p>
            {deleteError && <p className="text-sm text-red-700">{deleteError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setToDelete(null)}
                className="h-11 rounded-full border border-shop-outline px-5 text-sm font-semibold hover:bg-shop-card-low"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="h-11 rounded-full bg-red-700 px-5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}