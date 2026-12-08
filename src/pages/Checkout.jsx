
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Phone,
  User,
  ShoppingBag,
  ArrowLeft,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import api from "../api/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3005";

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price || 0) + " so'm";
}

function getImageUrl(image) {
  if (!image) return null;
  if (image.startsWith("http")) return image;

  return `${API_URL}/${image.replace(/^\/+/, "")}`;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    cart,
    loading,
    clearCart,
  } = useCart();

  const items = Array.isArray(cart?.items) ? cart.items : [];

  const totalPrice = items.reduce((total, item) => {
    if (!item.product) return total;
    return total + item.product.price * item.quantity;
  }, 0);

  const [form, setForm] = useState({
    fullName: user?.name || "",
    phone: "",
    address: user?.address || "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Savatingiz bo'sh!");
      return;
    }

    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("Barcha maydonlarni to'ldiring!");
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post("/orders", {
        shippingAddress: form.address.trim(),
        phone: form.phone.trim(),
        fullName: form.fullName.trim(),
        paymentMethod: "cash",
      });

      setSuccess(true);

      // Backend order yaratgandan keyin savatni o'zi tozalasa,
      // bu qismni CartContext bilan sinxronlashtiramiz.
      await clearCart().catch(() => {});

      setTimeout(() => {
        navigate("/my-orders", {
          state: {
            order: response.data.order || response.data.data,
          },
        });
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Buyurtma yuborishda xatolik yuz berdi"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoaderCircle className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  if (items.length === 0 && !success) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag size={65} className="text-gray-300 mb-5" />

        <h2 className="text-2xl font-bold text-gray-800">
          Savatingiz bo'sh
        </h2>

        <p className="text-gray-500 mt-2 mb-6">
          Buyurtma berish uchun avval savatga mahsulot qo'shing.
        </p>

        <Link
          to="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700"
        >
          Mahsulotlarni ko'rish
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-4"
          >
            <ArrowLeft size={18} />
            Savatga qaytish
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">
            Buyurtmani rasmiylashtirish
          </h1>

          <p className="text-gray-500 mt-2">
            Yetkazib berish ma'lumotlarini kiriting.
          </p>
        </div>

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl flex items-center gap-3">
            <CheckCircle2 size={24} />
            Buyurtmangiz muvaffaqiyatli qabul qilindi!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Customer information */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Yetkazib berish ma'lumotlari
                </h2>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      To'liq ism
                    </label>

                    <div className="relative">
                      <User
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="text"
                        name="fullName"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Ism va familiyangiz"
                        className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon raqam
                    </label>

                    <div className="relative">
                      <Phone
                        size={19}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+998 90 123 45 67"
                        className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Yetkazib berish manzili
                    </label>

                    <div className="relative">
                      <MapPin
                        size={19}
                        className="absolute left-3 top-4 text-gray-400"
                      />

                      <textarea
                        name="address"
                        value={form.address}
                        onChange={handleChange}
                        placeholder="Viloyat, shahar, ko'cha, uy raqami..."
                        rows={4}
                        className="w-full border border-gray-200 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 resize-none"
                        required
                      />
                    </div>
                  </div>

                </div>

                <div className="mt-6 bg-blue-50 rounded-xl p-4">
                  <p className="font-semibold text-blue-800">
                    To'lov turi
                  </p>

                  <p className="text-sm text-blue-700 mt-1">
                    Hozircha faqat yetkazib berilganda naqd pul orqali to'lash mumkin.
                  </p>
                </div>

                {error && (
                  <div className="mt-5 bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || success}
                  className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle size={20} className="animate-spin" />
                      Buyurtma yuborilmoqda...
                    </>
                  ) : (
                    "Buyurtmani tasdiqlash"
                  )}
                </button>
              </div>
            </div>

            {/* Order summary */}
            <div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  Buyurtma xulosasi
                </h2>

                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {items.map((item) => {
                    const product = item.product;
                    if (!product) return null;

                    const imageUrl = getImageUrl(product.product_img);

                    return (
                      <div
                        key={product._id}
                        className="flex gap-3 items-center"
                      >
                        <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={product.name}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <ShoppingBag className="text-gray-300" />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-800 truncate">
                            {product.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {item.quantity} dona
                          </p>
                        </div>

                        <p className="font-semibold text-sm text-gray-800 whitespace-nowrap">
                          {formatPrice(product.price * item.quantity)}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-gray-200 mt-5 pt-5 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Mahsulotlar</span>
                    <span>{items.reduce((sum, item) => sum + item.quantity, 0)} ta</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Yetkazib berish</span>
                    <span>Keyin hisoblanadi</span>
                  </div>

                  <div className="border-t border-gray-200 pt-4 flex justify-between items-center gap-3">
                    <span className="font-bold text-gray-900">
                      Jami:
                    </span>

                    <span className="text-xl font-bold text-blue-600">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}
