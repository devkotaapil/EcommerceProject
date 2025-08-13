import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await fetch(`https://dummyjson.com/product/${id}`);
        if (!res.ok) throw new Error("Failed to fetch product");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
        toast.error(err.message || "Error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="p-4">Loading…</div>;
  if (!product) return <div className="p-4">No product found.</div>;

  return (
    <div className="flex items-center justify-center p-6">
      <div className="bg-amber-400 flex flex-col items-center justify-center rounded p-4 w-full max-w-md">
        <img
          className="object-contain w-full h-64 mb-3 rounded"
          src={product.images?.[0]}
          alt={product.title}
        />
        <span className="text-lg font-semibold">{product.title}</span>
        <span className="text-sm text-gray-700">ID: {product.id}</span>
        <p className="mt-2 text-sm">{product.description}</p>
        <p className="mt-1 font-medium">${product.price}</p>
      </div>
    </div>
  );
}

export default ProductDetails;
