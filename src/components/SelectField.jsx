export function SelectField({ label, value, onChange, options, disabled = false }) {
    return (
      <label className="block">
        <span className="mb-1.5 block text-label-lg font-label text-shop-text">{label}</span>
        <select
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full rounded-lg border border-shop-outline bg-shop-card px-3 text-body-md text-shop-text focus:border-shop-primary focus:ring-1 focus:ring-shop-primary focus:outline-none disabled:bg-shop-card-low disabled:text-shop-muted"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    );
  }