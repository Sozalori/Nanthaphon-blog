import { Icon } from "./Icon";

export function Banner({ variant, children }) {
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-lg border px-3 py-2.5 text-label-md font-label ${
        isError ? "border-red-600 bg-red-100 text-red-800" : "border-green-700 bg-green-100 text-green-800"
      }`}
    >
      <Icon name={isError ? "error" : "check_circle"} className="text-body-lg" />
      <span>{children}</span>
    </div>
  );
}