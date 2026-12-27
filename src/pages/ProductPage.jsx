import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductDetail } from "../components/ProductDetail";
import { Bone } from "../components/ProductSkeleton";
import { Icon } from "../components/Icon";
import { RecentlyViewed } from "../components/RecentlyViewed";
import { fetchProductById } from "../api/products";

export function ProductPage({ type, onAddToCart }) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setStatus("loading");
      try {
        const data = await fetchProductById(type, productId);
        if (!ignore) {
          setProduct(data);
          setStatus("success");
        }
      } catch (error) {
        if (!ignore) {
          setStatus("error");
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [type, productId, reloadKey]);

  const isBox = type === "boosters";

  if (status === "success") {
    return (
      <>
        <ProductDetail product={product} isBox={isBox} onAddToCart={onAddToCart} />
        <RecentlyViewed type={type} />
      </>
    );
  }

  if (status === "error") {
    return (
      <section className="mx-auto flex max-w-340 justify-center px-4 py-16 md:px-8">
        <div className="flex w-full max-w-lg flex-col items-center rounded-xl border border-shop-outline bg-shop-card px-6 py-10 text-center shadow-sm">
          <span className="flex size-12 items-center justify-center rounded-full bg-red-100 text-red-700">
            <Icon name="error" className="text-headline-md" />
          </span>
          <h1 className="mt-4 text-title-lg font-semibold text-shop-text">We couldn't find that product.</h1>
          <p className="mt-1 text-body-md text-shop-text-variant">It may have sold out or the link may be outdated.</p>
          <div className="mt-5 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setReloadKey(reloadKey + 1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
            >
              <Icon name="refresh" className="text-body-lg" />
              Try again
            </button>
            <Link to={isBox ? "/boxes" : "/singles"} className="text-label-lg font-label text-shop-primary hover:underline">
              Back to shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-6 md:px-8 md:py-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Bone className="aspect-63/88 w-full max-w-90 rounded-xl" />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-7">
          <Bone className="h-5 w-32 rounded-full" />
          <Bone className="h-9 w-2/3 rounded-lg" />
          <Bone className="h-6 w-1/3 rounded" />
          <Bone className="h-4 w-full max-w-xl rounded" />
          <Bone className="h-12 w-full max-w-sm rounded-full" />
        </div>
      </div>
    </section>
  );
}