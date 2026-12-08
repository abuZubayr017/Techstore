
import { Link } from "react-router-dom";
import { ShoppingCart, Eye } from "lucide-react";
import { useCart } from "../context/CartContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3005";

function getImageUrl(image) {
  if (!image) return null;
  if (image.startsWith("http")) return image;

  return `${API_URL}/${image.replace(/^\/+/, "")}`;
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const imageUrl = getImageUrl(product.product_img);

  const handleAddToCart = async () => {
    try {
      await addToCart(product);
    } catch (error) {
      console.error("Cart error:", error);
      alert(
        error.response?.data?.message ||
        "Mahsulot savatga qo‘shilmadi"
      );
    }
  };

  return (
    <div className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <Link
        to={`/products/${product._id}`}
        className="block relative bg-slate-50 h-56 p-5"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            No image
          </div>
        )}

        {product.count <= 0 && (
          <span className="absolute top-3 left-3 bg-red-100 text-red-600 text-xs px-3 py-1 rounded-full font-semibold">
            Sotuvda yo‘q
          </span>
        )}

        <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm">
          <Eye size={18} className="text-slate-600" />
        </div>
      </Link>

      <div className="p-5">
        <p className="text-xs uppercase tracking-wider text-blue-600 font-bold">
          {product.brand}
        </p>

        <Link to={`/products/${product._id}`}>
          <h3 className="font-bold text-slate-800 text-lg mt-2 line-clamp-1 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-slate-500 mt-2 capitalize">
          {product.category}
        </p>

        <div className="flex items-center justify-between mt-5 gap-3">
          <div>
            <p className="text-xs text-slate-400">Narxi</p>
            <p className="text-xl font-extrabold text-slate-900">
              {Number(product.price).toLocaleString("uz-UZ")} so‘m
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.count <= 0}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white p-3 rounded-xl transition"
            title="Savatga qo‘shish"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
