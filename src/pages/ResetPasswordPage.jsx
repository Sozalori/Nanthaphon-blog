import { useState } from "react";
import { FormField } from "../components/FormField";
import { Banner } from "../components/Banner";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { changePassword } from "../api/auth";

const emptyForm = { current: "", next: "", confirm: "" };

export function ResetPasswordPage({ currentUser }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  function update(field, value) {
    setForm({ ...form, [field]: value });
    setMessage(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = {};
    if (!form.current) {
      found.current = "Please enter your current password.";
    }
    if (form.next.length < 8) {
      found.next = "Password must be at least 8 characters.";
    }
    if (form.confirm !== form.next) {
      found.confirm = "Passwords do not match.";
    }
    setErrors(found);
    setMessage(null);
    if (Object.keys(found).length === 0) {
      setConfirming(true);
    }
  }

  async function handleConfirm() {
    setBusy(true);
    try {
      const ok = await changePassword(currentUser.id, form.current, form.next);
      if (ok) {
        setMessage({ variant: "success", text: "Password updated successfully" });
        setForm(emptyForm);
      } else {
        setMessage({ variant: "error", text: "Current password is incorrect" });
      }
    } catch (error) {
      setMessage({ variant: "error", text: "Something went wrong. Please try again." });
    }
    setBusy(false);
    setConfirming(false);
  }

  return (
    <div>
      <h1 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Reset password</h1>
      <p className="mt-1 text-body-md text-shop-text-variant">Update your password to keep your account secure.</p>

      <form noValidate onSubmit={handleSubmit} className="mt-6 flex max-w-md flex-col gap-4">
        {message && <Banner variant={message.variant}>{message.text}</Banner>}
        <FormField label="Current password" type="password" value={form.current} onChange={(value) => update("current", value)} error={errors.current} autoComplete="current-password" />
        <FormField label="New password" type="password" value={form.next} onChange={(value) => update("next", value)} error={errors.next} hint="At least 8 characters" autoComplete="new-password" />
        <FormField label="Confirm new password" type="password" value={form.confirm} onChange={(value) => update("confirm", value)} error={errors.confirm} autoComplete="new-password" />
        <button
          type="submit"
          className="inline-flex min-h-11 w-fit items-center rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
        >
          Reset password
        </button>
      </form>

      <ConfirmDialog
        open={confirming}
        title="Reset password?"
        message="You will need to use your new password the next time you log in."
        busy={busy}
        onConfirm={handleConfirm}
        onCancel={() => setConfirming(false)}
      />
    </div>
  );
}