
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  PackageOpen,
  LoaderCircle,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3005";

function getImageUrl(image) {
  if (!image) return null;
  if (image.startsWith("http")) return image;

  return `${API_URL}/${image.replace(/^\/+/, "")}`;
}

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price || 0) + " so'm";
}

export default function Cart() {
  const {
    cart,
    loading,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [processingId, setProcessingId] = useState(null);
  const [clearing, setClearing] = useState(false);

  const items = Array.isArray(cart?.items) ? cart.items : [];

  const totalPrice = items.reduce((total, item) => {
    const product = item.product;
    if (!product) return total;

    return total + product.price * item.quantity;
  }, 0);

  const totalCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      setProcessingId(productId);
      await updateQuantity(productId, quantity);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        error.message ||
        "Miqdorni o'zgartirishda xatolik yuz berdi"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleRemove = async (productId) => {
    try {
      setProcessingId(productId);
      await removeFromCart(productId);
    } catch (error) {
      alert(
        error.response?.data?.message ||
        error.message ||
        "Mahsulotni o'chirishda xatolik yuz berdi"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm("Savatdagi barcha mahsulotlar o'chirilsinmi?")) {
      return;
    }

    try {
      setClearing(true);
      await clearCart();
    } catch (error) {
      alert(
        error.response?.data?.message ||
        error.message ||
        "Savatni tozalashda xatolik yuz berdi"
      );
    } finally {
      setClearing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoaderCircle className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4">
        <div className="bg-gray-100 rounded-full p-7 mb-5">
          <PackageOpen size={65} className="text-gray-400" />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Savatingiz hozircha bo'sh
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Xarid qilishni boshlash uchun mahsulotlarni ko'ring.
        </p>

        <Link
          to="/products"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          Mahsulotlarni ko'rish
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Savat
            </h1>

            <p className="text-gray-500 mt-1">
              {totalCount} ta mahsulot
            </p>
          </div>

          <button
            onClick={handleClearCart}
            disabled={clearing}
            className="text-red-500 hover:text-red-700 font-medium disabled:opacity-50"
          >
            {clearing ? "Tozalanmoqda..." : "Savatni tozalash"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Products */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const product = item.product;

              if (!product) return null;

              const productId = product._id;
              const imageUrl = getImageUrl(product.product_img);
              const isProcessing = processingId === productId;

              return (
                <div
                  key={productId}
                  className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100"
                >
                  <div className="flex flex-col sm:flex-row gap-5">

                    {/* Image */}
                    <Link
                      to={`/products/${productId}`}
                      className="w-full sm:w-36 h-36 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden shrink-0"
                    >
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={product.name}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <ShoppingCart
                          size={45}
                          className="text-gray-300"
                        />
                      )}
                    </Link>

                    {/* Product info */}
                    <div className="flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-sm text-blue-600 font-medium">
                          {product.brand}
                        </p>

                        <Link
                          to={`/products/${productId}`}
                          className="text-lg font-bold text-gray-800 hover:text-blue-600"
                        >
                          {product.name}
                        </Link>

                        <p className="text-sm text-gray-500 mt-1">
                          {product.category}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">

                        {/* Quantity */}
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button
                            onClick={() =>
                              handleQuantity(
                                productId,
                                item.quantity - 1
                              )
                            }
                            disabled={isProcessing || item.quantity <= 1}
                            className="p-2 hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Minus size={16} />
                          </button>

                          <span className="w-10 text-center font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              handleQuantity(
                                productId,
                                item.quantity + 1
                              )
                            }
                            disabled={
                              isProcessing ||
                              item.quantity >= product.count
                            }
                            className="p-2 hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => handleRemove(productId)}
                          disabled={isProcessing}
                          className="flex items-center gap-2 text-red-500 hover:text-red-700 text-sm font-medium disabled:opacity-50"
                        >
                          <Trash2 size={17} />
                          O'chirish
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="sm:text-right sm:min-w-32">
                      <p className="text-sm text-gray-500">
                        Narxi
                      </p>

                      <p className="text-lg font-bold text-gray-900">
                        {formatPrice(product.price * item.quantity)}
                      </p>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Buyurtma xulosasi
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Mahsulotlar soni</span>
                  <span>{totalCount} ta</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Yetkazib berish</span>
                  <span className="text-green-600 font-medium">
                    Keyin hisoblanadi
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center gap-3">
                    <span className="font-semibold text-gray-800">
                      Jami:
                    </span>

                    <span className="text-xl font-bold text-blue-600">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to="/checkout"
                className="mt-6 w-full flex justify-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
              >
                Buyurtma berish
              </Link>

              <Link
                to="/products"
                className="mt-4 flex items-center justify-center gap-2 text-gray-600 hover:text-blue-600 text-sm font-medium"
              >
                <ArrowLeft size={17} />
                Xaridni davom ettirish
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
