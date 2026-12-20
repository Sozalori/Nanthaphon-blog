import { useEffect, useState } from "react";
import { ProductDetail } from "../components/ProductDetail";
import { ProductStatus } from "../components/ProductStatus";
import { fetchProductById } from "../api/products";

export function ProductPage({ type, productId }) {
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

  if (status === "success") {
    return <ProductDetail product={product} />;
  }
  return <ProductStatus status={status} itemCount={0} onRetry={() => setReloadKey(reloadKey + 1)} />;
}