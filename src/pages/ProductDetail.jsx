
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
} from "lucide-react";

import { getProductById } from "../api/productApi";
import { useCart } from "../context/CartContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3005";

function getImageUrl(image) {
  if (!image) return null;
  if (image.startsWith("http")) return image;
  return `${API_URL}/${image.replace(/^\/+/, "")}`;
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await getProductById(id);
        setProduct(response.data.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Mahsulot topilmadi"
        );
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    setAdding(true);

    try {
      await addToCart(product, quantity);
      alert("Mahsulot savatga qo‘shildi!");
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Savatga qo‘shishda xatolik"
      );
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] grid place-items-center">
        Yuklanmoqda...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] grid place-items-center text-center">
        <div>
          <h2 className="text-2xl font-bold">
            {error || "Mahsulot topilmadi"}
          </h2>
          <Link
            to="/products"
            className="text-blue-600 font-semibold mt-4 inline-block"
          >
            Mahsulotlarga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const imageUrl = getImageUrl(product.product_img);
  const outOfStock = product.count <= 0;

  return (
    <div className="bg-slate-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">

        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8"
        >
          <ArrowLeft size={18} />
          Mahsulotlarga qaytish
        </Link>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 md:p-10 grid lg:grid-cols-2 gap-10">

          {/* IMAGE */}
          <div className="bg-slate-50 rounded-2xl min-h-[350px] md:min-h-[500px] flex items-center justify-center p-8">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={product.name}
                className="max-h-[430px] w-full object-contain"
              />
            ) : (
              <span className="text-slate-400">
                Rasm mavjud emas
              </span>
            )}
          </div>

          {/* INFO */}
          <div className="flex flex-col justify-center">
            <span className="text-blue-600 font-bold uppercase text-sm">
              {product.brand}
            </span>

            <h1 className="text-3xl md:text-4xl font-black mt-3">
              {product.name}
            </h1>

            <p className="text-slate-500 mt-4 leading-relaxed">
              {product.name} — TechStore katalogidagi mahsulot.
              Batafsil ma'lumot olish uchun sotuvchi bilan bog‘lanishingiz mumkin.
            </p>

            <div className="mt-7">
              <p className="text-sm text-slate-400">
                Mahsulot narxi
              </p>
              <p className="text-3xl font-black text-slate-900 mt-1">
                {Number(product.price).toLocaleString("uz-UZ")} so‘m
              </p>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <span className="bg-slate-100 px-4 py-2 rounded-lg text-sm capitalize">
                Kategoriya: {product.category}
              </span>

              <span className={`px-4 py-2 rounded-lg text-sm ${
                outOfStock
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-700"
              }`}>
                {outOfStock
                  ? "Sotuvda yo‘q"
                  : `${product.count} dona mavjud`}
              </span>
            </div>

            {!outOfStock && (
              <div className="mt-7">
                <p className="font-semibold mb-3">Miqdori</p>

                <div className="flex items-center border border-slate-200 rounded-xl w-fit">
                  <button
                    onClick={() =>
                      setQuantity((q) => Math.max(1, q - 1))
                    }
                    className="p-3 hover:bg-slate-100"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="w-12 text-center font-bold">
                    {quantity}
                  </span>

                  <button
                    onClick={() =>
                      setQuantity((q) =>
                        Math.min(product.count, q + 1)
                      )
                    }
                    className="p-3 hover:bg-slate-100"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={outOfStock || adding}
              className="mt-7 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3"
            >
              <ShoppingCart size={21} />
              {adding ? "Qo‘shilmoqda..." : "Savatga qo‘shish"}
            </button>

            <div className="border-t border-slate-100 mt-8 pt-6 space-y-4">
              <div className="flex items-center gap-3 text-slate-600">
                <Truck className="text-blue-600" />
                <span>Qulay yetkazib berish</span>
              </div>

              <div className="flex items-center gap-3 text-slate-600">
                <ShieldCheck className="text-blue-600" />
                <span>Ishonchli xarid</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
