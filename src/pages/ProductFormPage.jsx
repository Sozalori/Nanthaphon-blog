import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FormField } from "../components/FormField";
import { SelectField } from "../components/SelectField";
import { Banner } from "../components/Banner";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { Icon } from "../components/Icon";
import { fetchProductById } from "../api/products";
import { fetchSets } from "../api/sets";
import { codeTaken, createProduct, deleteProduct, updateProduct } from "../api/admin";
import { games } from "../data/games";

const typeOptions = [
  { value: "singles", label: "Single card" },
  { value: "boosters", label: "Booster box" },
];
const gameOptions = games.map((game) => ({ value: game.slug, label: game.name }));
const rarityOptions = ["Rare", "Holo", "Uncommon", "Common"].map((value) => ({ value, label: value }));
const languageOptions = [
  { value: "EN", label: "English" },
  { value: "JP", label: "Japanese" },
  { value: "TH", label: "Thai" },
];
const statusOptions = [
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
];

const emptyForm = {
  game: games[0].slug,
  name: "",
  set: "",
  code: "",
  rarity: "Rare",
  language: "JP",
  price: "",
  stock: "",
  image: "",
  description: "",
  status: "published",
};

export function ProductFormPage() {
  const { type: routeType, id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [productType, setProductType] = useState(routeType || "singles");
  const [form, setForm] = useState(emptyForm);
  const [sets, setSets] = useState([]);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loadStatus, setLoadStatus] = useState(isEdit ? "loading" : "ready");
  const [busy, setBusy] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const isSingle = productType === "singles";

  useEffect(() => {
    let ignore = false;
    fetchSets()
      .then((data) => {
        if (!ignore) {
          setSets(data);
        }
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!isEdit) {
      return;
    }
    let ignore = false;
    setLoadStatus("loading");
    fetchProductById(routeType, id)
      .then((item) => {
        if (ignore) {
          return;
        }
        setForm({
          game: item.game || games[0].slug,
          name: item.name || "",
          set: item.set || "",
          code: item.code || "",
          rarity: item.rarity || "Rare",
          language: item.language || "JP",
          price: String(item.price),
          stock: String(item.stock),
          image: item.image || "",
          description: item.description || "",
          status: item.status || "published",
        });
        setLoadStatus("ready");
      })
      .catch(() => {
        if (!ignore) {
          setLoadStatus("error");
        }
      });
    return () => {
      ignore = true;
    };
  }, [isEdit, routeType, id]);

  function update(field, value) {
    setForm({ ...form, [field]: value });
    setMessage("");
  }

  function changeGame(value) {
    setForm({ ...form, game: value, set: "" });
    setMessage("");
  }

  function validate() {
    const found = {};
    if (!form.name.trim()) {
      found.name = "Name is required.";
    }
    if (!form.set.trim()) {
      found.set = "Please choose a set.";
    }
    if (!form.code.trim()) {
      found.code = "Code is required.";
    }
    if (form.price === "" || Number.isNaN(Number(form.price)) || Number(form.price) < 0) {
      found.price = "Enter a valid price.";
    }
    if (form.stock === "" || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
      found.stock = "Enter a whole number, 0 or more.";
    }
    if (!form.image.trim()) {
      found.image = "Image path is required.";
    }
    return found;
  }

  function buildPayload(status) {
    const payload = {
      name: form.name.trim(),
      game: form.game,
      set: form.set.trim(),
      code: form.code.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image.trim(),
      description: form.description.trim(),
      status,
    };
    if (isSingle) {
      payload.rarity = form.rarity;
      payload.rare = form.rarity === "Rare";
      payload.language = form.language;
      payload.condition = "NM";
    }
    return payload;
  }

  async function save(status) {
    const found = validate();
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length > 0) {
      return;
    }
    setBusy(true);
    try {
      const own = isEdit ? { type: routeType, id } : null;
      if (await codeTaken(form.code.trim(), own)) {
        setErrors({ code: "This code is already used by another product." });
        setBusy(false);
        return;
      }
      const payload = buildPayload(status);
      if (isEdit) {
        await updateProduct(productType, id, payload);
      } else {
        await createProduct(productType, payload);
      }
      let text = "Changes saved";
      if (!isEdit) {
        text = status === "published" ? "Product published" : "Saved as draft";
      }
      navigate("/admin/products", { state: { message: text } });
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    try {
      await deleteProduct(productType, id);
      navigate("/admin/products", { state: { message: "Product deleted" } });
    } catch (error) {
      setMessage("Could not delete the product. Please try again.");
      setBusy(false);
      setConfirmingDelete(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    save(isEdit ? form.status : "published");
  }

  const title = isEdit ? `Edit Product: ${form.name || "..."}` : "Create Product";

  const gameSets = sets.filter((item) => item.game === form.game);
  const setOptions = [
    { value: "", label: gameSets.length > 0 ? "Select a set" : "No sets for this game yet" },
    ...gameSets.map((item) => ({ value: item.code, label: `${item.code} - ${item.name}` })),
  ];
  if (form.set && !gameSets.some((item) => item.code === form.set)) {
    setOptions.push({ value: form.set, label: `${form.set} (not in sets)` });
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/admin/products" className="inline-flex items-center gap-1.5 text-label-lg font-label text-shop-primary hover:underline">
        <Icon name="arrow_back" className="text-body-lg" />
        Back to products
      </Link>
      <h1 className="mt-3 font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h1>

      {loadStatus === "loading" && <p className="mt-6 text-body-md text-shop-text-variant">Loading product...</p>}

      {loadStatus === "error" && (
        <div className="mt-6">
          <Banner variant="error">Could not load this product. It may have been deleted.</Banner>
        </div>
      )}

      {loadStatus === "ready" && (
        <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 rounded-xl border border-shop-outline bg-shop-card p-5 md:p-8">
          <h2 className="font-display text-headline-md text-shop-text">{isEdit ? "Product Details" : "New Product Details"}</h2>
          {message && <Banner variant="error">{message}</Banner>}

          <fieldset disabled={isEdit} className="flex flex-wrap items-center gap-4">
            <legend className="sr-only">Type</legend>
            <span className="text-label-lg font-label text-shop-text">Type</span>
            {typeOptions.map((option) => (
              <label key={option.value} className="inline-flex items-center gap-2 text-body-md text-shop-text">
                <input
                  type="radio"
                  name="type"
                  value={option.value}
                  checked={productType === option.value}
                  onChange={() => setProductType(option.value)}
                  className="size-4 accent-shop-primary"
                />
                {option.label}
              </label>
            ))}
          </fieldset>

          <div className="grid gap-4 md:grid-cols-2">
            <FormField label="Name" value={form.name} onChange={(value) => update("name", value)} error={errors.name} placeholder="[Card name]" />
            <SelectField label="Game" value={form.game} onChange={changeGame} options={gameOptions} />
            <div>
              <SelectField label="Set" value={form.set} onChange={(value) => update("set", value)} options={setOptions} />
              {errors.set && <p className="mt-1.5 text-label-md font-label text-red-700">{errors.set}</p>}
              {gameSets.length === 0 && (
                <p className="mt-1.5 text-label-md text-shop-text-variant">
                  No sets for this game yet.{" "}
                  <Link to="/admin/sets" className="text-shop-primary hover:underline">
                    Create one first
                  </Link>
                  .
                </p>
              )}
            </div>
            <FormField label="Code" value={form.code} onChange={(value) => update("code", value)} error={errors.code} placeholder="[Card or box code]" />
            {isSingle && (
              <>
                <SelectField label="Category" value={form.rarity} onChange={(value) => update("rarity", value)} options={rarityOptions} />
                <SelectField label="Language" value={form.language} onChange={(value) => update("language", value)} options={languageOptions} />
                <FormField label="Condition" value="NM" onChange={() => {}} hint="All cards are sold in brand-new condition (NM)." />
              </>
            )}
            <FormField label="Price (฿)" type="number" value={form.price} onChange={(value) => update("price", value)} error={errors.price} placeholder="[฿ price]" />
            <FormField label="Stock" type="number" value={form.stock} onChange={(value) => update("stock", value)} error={errors.stock} placeholder="0" />
            {isEdit && <SelectField label="Status" value={form.status} onChange={(value) => update("status", value)} options={statusOptions} />}
          </div>

          <div className="flex items-start gap-4">
            {form.image.trim() ? (
              <img src={form.image.trim()} alt="Preview" className="h-28 w-20 shrink-0 rounded-lg border border-shop-outline bg-shop-card-high object-cover" />
            ) : (
              <span className="flex h-28 w-20 shrink-0 items-center justify-center rounded-lg border border-dashed border-shop-outline text-shop-muted">
                <Icon name="image" className="text-headline-md" />
              </span>
            )}
            <div className="flex-1">
              <FormField
                label="Image path"
                value={form.image}
                onChange={(value) => update("image", value)}
                error={errors.image}
                placeholder="/images/card-name.jpg"
                hint="Put the file in public/images, then type its path here."
              />
            </div>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-label-lg font-label text-shop-text">Description</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
              placeholder="[Short product description]"
              className="w-full rounded-lg border border-shop-outline bg-shop-card px-3.5 py-2.5 text-body-md text-shop-text placeholder:text-shop-muted focus:border-shop-primary focus:ring-1 focus:ring-shop-primary focus:outline-none"
            />
          </label>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              {isEdit && (
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  disabled={busy}
                  className="inline-flex min-h-11 items-center rounded-full border border-red-600 px-5 text-label-lg font-label text-red-700 hover:bg-red-50 disabled:opacity-60"
                >
                  Delete product
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to="/admin/products" className="inline-flex min-h-11 items-center px-3 text-label-lg font-label text-shop-text-variant hover:text-shop-primary">
                Cancel
              </Link>
              {!isEdit && (
                <button
                  type="button"
                  onClick={() => save("draft")}
                  disabled={busy}
                  className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-5 text-label-lg font-label text-shop-text hover:border-shop-primary disabled:opacity-60"
                >
                  Save as draft
                </button>
              )}
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-11 items-center rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover disabled:opacity-60"
              >
                {busy ? "Saving..." : isEdit ? "Save changes" : "Publish"}
              </button>
            </div>
          </div>
        </form>
      )}

      <ConfirmDialog
        open={confirmingDelete}
        danger
        title="Delete product?"
        message={`${form.name}. This action cannot be undone.`}
        confirmLabel="Delete"
        busy={busy}
        onConfirm={handleDelete}
        onCancel={() => setConfirmingDelete(false)}
      />
    </div>
  );
}