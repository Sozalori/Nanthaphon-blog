import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormField } from "../components/FormField";
import { Icon } from "../components/Icon";
import { emailExists, registerUser } from "../api/auth";

export function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("idle");

  function update(field, value) {
    setForm({ ...form, [field]: value });
  }

  function validate() {
    const found = {};
    if (!form.name.trim()) {
      found.name = "Name is required.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      found.email = "Please enter a valid email address.";
    }
    if (form.password.length < 8) {
      found.password = "Password must be at least 8 characters.";
    }
    if (form.confirm !== form.password) {
      found.confirm = "Passwords do not match.";
    }
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) {
      return;
    }
    setStatus("submitting");
    try {
      const email = form.email.trim().toLowerCase();
      if (await emailExists(email)) {
        setFormError("This email is already registered. Try logging in instead.");
        setStatus("idle");
        return;
      }
      await registerUser({ name: form.name.trim(), email, password: form.password });
      setStatus("success");
    } catch (error) {
      setFormError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "success") {
    return (
      <section className="px-4 py-10 md:py-14">
        <div className="mx-auto flex w-full max-w-110 flex-col items-center rounded-xl border border-shop-outline bg-shop-card p-6 text-center shadow-sm md:p-8">
          <span className="flex size-12 items-center justify-center rounded-full bg-shop-success-container text-shop-on-success-container">
            <Icon name="check" className="text-headline-md" />
          </span>
          <h1 className="mt-4 font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Account created</h1>
          <p className="mt-1 text-body-md text-shop-text-variant">Welcome to Angkui Card Shop. You can now log in.</p>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-shop-primary text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
          >
            Continue
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4 py-10 md:py-14">
      <div className="mx-auto w-full max-w-110 rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm md:p-8">
        <h1 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Create your account</h1>
        <p className="mt-1 text-body-md text-shop-text-variant">Join Angkui Card Shop to manage your collector profile.</p>

        <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-600 bg-red-100 px-3 py-2.5 text-label-md font-label text-red-800"
            >
              <Icon name="error" className="text-body-lg" />
              <span>
                {formError}{" "}
                {formError.includes("already registered") && (
                  <Link to="/login" className="underline">
                    Log in
                  </Link>
                )}
              </span>
            </div>
          )}
          <FormField label="Full name" value={form.name} onChange={(value) => update("name", value)} error={errors.name} placeholder="[Full name]" autoComplete="name" />
          <FormField label="Email" type="email" value={form.email} onChange={(value) => update("email", value)} error={errors.email} placeholder="[email@example.com]" autoComplete="email" />
          <FormField label="Password" type="password" value={form.password} onChange={(value) => update("password", value)} error={errors.password} hint="At least 8 characters" autoComplete="new-password" />
          <FormField label="Confirm password" type="password" value={form.confirm} onChange={(value) => update("confirm", value)} error={errors.confirm} autoComplete="new-password" />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-shop-primary text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Icon name="progress_activity" className="animate-spin text-body-lg" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-body-md text-shop-text-variant">
          Already have an account?{" "}
          <Link to="/login" className="font-label text-shop-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
}