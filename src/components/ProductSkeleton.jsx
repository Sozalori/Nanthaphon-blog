export function Bone({ className }) {
    return (
      <div
        className={`animate-[shimmer_1.5s_linear_infinite] bg-linear-to-r from-shop-card-low via-shop-card-high to-shop-card-low bg-size-[200%_100%] ${className}`}
      />
    );
  }
  
  export function ProductSkeleton() {
    return (
      <div className="flex h-full flex-col rounded-xl border border-shop-outline bg-shop-card p-3">
        <Bone className="mb-3 aspect-63/88 w-full rounded-lg" />
        <Bone className="mb-2 h-4 w-3/4 rounded" />
        <Bone className="h-3 w-1/2 rounded" />
        <Bone className="mt-3 h-5 w-20 rounded" />
        <div className="mt-auto flex gap-2 pt-3">
          <Bone className="h-8 w-22 rounded-lg" />
          <Bone className="h-8 flex-1 rounded-lg" />
        </div>
      </div>
    );
  }
  
  export function SkeletonList({ layout, count }) {
    const numbers = [1, 2, 3, 4, 5, 6].slice(0, count);
  
    if (layout === "row") {
      return (
        <div className="flex gap-4 overflow-hidden py-2">
          {numbers.map((number) => (
            <div key={number} className="w-60 shrink-0">
              <ProductSkeleton />
            </div>
          ))}
        </div>
      );
    }
  
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {numbers.map((number) => (
          <ProductSkeleton key={number} />
        ))}
      </div>
    );
  }