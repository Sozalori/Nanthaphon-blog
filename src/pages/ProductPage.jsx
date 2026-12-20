import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductDetail } from "../components/ProductDetail";
import { ProductStatus } from "../components/ProductStatus";
import { Icon } from "../components/Icon";
import { fetchProductById } from "../api/products";

export function ProductPage({ type }) {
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

  let content;
  if (status === "loading") {
    content = (
      <div className="mx-auto max-w-340 px-4 py-6 md:px-8">
        <div className="h-96 animate-pulse rounded-xl bg-shop-card-high" />
      </div>
    );
  } else if (status === "error") {
    content = (
      <div className="mx-auto max-w-340 px-4 py-6 md:px-8">
        <ProductStatus status="error" itemCount={0} onRetry={() => setReloadKey(reloadKey + 1)} />
      </div>
    );
  } else {
    content = <ProductDetail product={product} />;
  }

  return (
    <>
      <div className="mx-auto max-w-340 px-4 pt-6 md:px-8">
        <Link to={isBox ? "/boxes" : "/singles"} className="inline-flex items-center gap-1 text-label-lg font-label text-shop-primary hover:underline">
          <Icon name="arrow_back" className="text-body-lg" />
          {isBox ? "Back to boxes" : "Back to singles"}
        </Link>
      </div>
      {content}
    </>
  );
}