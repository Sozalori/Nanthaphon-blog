// props: categories (array ของข้อความ)
export function CategoryChips({ categories }) {
    return (
      <div className="mx-auto max-w-340 px-4 md:px-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-5 text-label-md font-label ${
                index === 0
                  ? "bg-shop-primary text-shop-on-primary shadow-sm"
                  : "border border-shop-outline bg-shop-card text-shop-text-variant hover:border-shop-primary hover:text-shop-text"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    );
  }