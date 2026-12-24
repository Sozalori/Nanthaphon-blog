import { useState } from "react";
import { Icon } from "./Icon";

export function FormField({ label, type = "text", value, onChange, error, invalid, placeholder, hint, autoComplete }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const hasError = Boolean(error) || invalid;

  return (
    <div>
      <label className="block">
        <span className="mb-1.5 block text-label-lg font-label text-shop-text">{label}</span>
        <span className="relative block">
          <input
            type={isPassword && show ? "text" : type}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            autoComplete={autoComplete}
            className={`min-h-11 w-full rounded-lg border bg-shop-card px-3.5 text-body-md text-shop-text placeholder:text-shop-muted focus:ring-1 focus:outline-none ${
              isPassword ? "pr-11" : ""
            } ${
              hasError
                ? "border-red-600 focus:border-red-600 focus:ring-red-600"
                : "border-shop-outline focus:border-shop-primary focus:ring-shop-primary"
            }`}
          />
          {isPassword && (
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow(!show)}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-shop-muted hover:text-shop-text"
            >
              <Icon name={show ? "visibility_off" : "visibility"} className="text-body-lg" />
            </button>
          )}
        </span>
      </label>
      {error && <p className="mt-1 text-label-md text-red-700">{error}</p>}
      {!error && hint && <p className="mt-1 text-label-md text-shop-text-variant">{hint}</p>}
    </div>
  );
}