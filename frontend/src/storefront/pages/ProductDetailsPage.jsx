import { useParams, Link } from "react-router-dom";
import useProduct from "../../hooks/useProduct";

const getImageUrl = (image) => {
  if (!image) return "";
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
  return `${baseUrl}${image.startsWith("/") ? "" : "/"}${image}`;
};

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { data: product, loading, error } = useProduct(id);

if (loading) {
  return (
    <section
      aria-busy="true"
      aria-label="Loading product details"
      className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse"
    >
      {/* Left: Image placeholder */}
      <div className="w-full h-96 bg-gray-200 rounded" />

      {/* Right: Product info placeholders */}
      <div className="flex flex-col justify-center space-y-4">
        <div className="h-4 w-24 bg-gray-200 rounded" />
        <div className="h-8 w-3/4 bg-gray-200 rounded" />
        <div className="h-6 w-1/4 bg-gray-200 rounded" />
        <div className="space-y-2 pt-2">
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-5/6 bg-gray-200 rounded" />
          <div className="h-4 w-2/3 bg-gray-200 rounded" />
        </div>
        <div className="h-11 w-40 bg-gray-200 rounded pt-4" />
      </div>
    </section>
  );
}
  if (error) {
    return (
      <div className="p-8 text-sm">
        <p className="mb-3">Could not load product: {error}</p>
        <Link to="/" className="underline">Back to store</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-8 text-sm">
        <p className="mb-3">Product not found.</p>
        <Link to="/" className="underline">Back to store</Link>
      </div>
    );
  }

  const mainImage = getImageUrl(product.image || product.images?.[0]);

  return (
    <section className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-surface-container-lowest overflow-hidden">
        {mainImage ? (
          <img
            src={mainImage}
            alt={product.title || "Product image"}
            className="w-full h-96 object-cover"
          />
        ) : (
          <div className="w-full h-96 flex items-center justify-center text-sm">
            No image available
          </div>
        )}
      </div>

      <div className="flex flex-col justify-center gap-4">
        {product.category && (
          <p className="text-xs uppercase tracking-wider">{product.category}</p>
        )}
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <p className="text-lg font-medium">
          ${Number(product.price || 0).toFixed(2)}
        </p>
        {product.description && (
          <p className="text-sm leading-relaxed">{product.description}</p>
        )}
      </div>
    </section>
  );
}