import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormField } from "../components/FormField";
import { Icon } from "../components/Icon";
import { loginUser } from "../api/auth";

export function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Email or password is incorrect.");
      return;
    }
    setStatus("submitting");
    try {
      const user = await loginUser(email.trim().toLowerCase(), password);
      if (user) {
        onLogin(user);
        navigate("/");
      } else {
        setError("Email or password is incorrect.");
        setStatus("idle");
      }
    } catch (failure) {
      setError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <section className="px-4 py-10 md:py-14">
      <div className="mx-auto w-full max-w-110 rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm md:p-8">
        <h1 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Welcome back</h1>
        <p className="mt-1 text-body-md text-shop-text-variant">Log in to your Angkui Card Shop account.</p>

        <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-red-600 bg-red-100 px-3 py-2.5 text-label-md font-label text-red-800"
            >
              <Icon name="error" className="text-body-lg" />
              {error}
            </div>
          )}
          <FormField label="Email" type="email" value={email} onChange={setEmail} invalid={Boolean(error)} placeholder="[email@example.com]" autoComplete="email" />
          <FormField label="Password" type="password" value={password} onChange={setPassword} invalid={Boolean(error)} autoComplete="current-password" />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-shop-primary text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Icon name="progress_activity" className="animate-spin text-body-lg" />
                Logging in...
              </>
            ) : (
              "Log in"
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-body-md text-shop-text-variant">
          New here?{" "}
          <Link to="/signup" className="font-label text-shop-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
}