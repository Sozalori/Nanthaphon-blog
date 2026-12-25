export function baht(value) {
    return `฿${value.toLocaleString()}`;
  }
  
  export function formatDate(iso) {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }