import { useState } from "react";
import { FormField } from "../components/FormField";
import { Banner } from "../components/Banner";
import { Icon } from "../components/Icon";
import { emailTakenByOther, updateProfile } from "../api/auth";

export function ProfilePage({ currentUser, onUpdateUser }) {
  const [form, setForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: currentUser.phone || "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [status, setStatus] = useState("idle");
  const initials = currentUser.name.trim().slice(0, 2).toUpperCase();

  function update(field, value) {
    setForm({ ...form, [field]: value });
    setMessage(null);
  }

  function validate() {
    const found = {};
    if (!form.name.trim()) {
      found.name = "Name is required.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      found.email = "Please enter a valid email address.";
    }
    const digits = form.phone.replace(/[\s-]/g, "");
    if (digits && !/^0\d{8,9}$/.test(digits)) {
      found.phone = "Please enter a valid phone number.";
    }
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    setMessage(null);
    if (Object.keys(found).length > 0) {
      return;
    }
    setStatus("saving");
    try {
      const email = form.email.trim().toLowerCase();
      if (await emailTakenByOther(email, currentUser.id)) {
        setErrors({ email: "This email is already registered." });
        setStatus("idle");
        return;
      }
      const saved = await updateProfile(currentUser.id, {
        name: form.name.trim(),
        email,
        phone: form.phone.trim(),
      });
      onUpdateUser(saved);
      setMessage({ variant: "success", text: "Profile updated successfully" });
    } catch (error) {
      setMessage({ variant: "error", text: "Something went wrong. Please try again." });
    }
    setStatus("idle");
  }

  return (
    <div>
      <div className="flex items-center gap-4 border-b border-shop-outline pb-6">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-shop-primary-container font-display text-headline-md text-shop-on-primary-container">
          {initials}
        </span>
        <div>
          <h1 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Profile</h1>
          <p className="text-body-md text-shop-text-variant">Manage your contact details for Angkui Card Shop.</p>
        </div>
      </div>

      <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        {message && <Banner variant={message.variant}>{message.text}</Banner>}
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Full name" value={form.name} onChange={(value) => update("name", value)} error={errors.name} autoComplete="name" />
          <FormField label="Email" type="email" value={form.email} onChange={(value) => update("email", value)} error={errors.email} autoComplete="email" />
          <FormField label="Phone" value={form.phone} onChange={(value) => update("phone", value)} error={errors.phone} placeholder="08X-XXX-XXXX" autoComplete="tel" />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={status === "saving"}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "saving" ? (
              <>
                <Icon name="progress_activity" className="animate-spin text-body-lg" />
                Saving...
              </>
            ) : (
              "Save changes"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}