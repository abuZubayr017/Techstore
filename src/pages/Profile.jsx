
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createProduct } from "../api/productApi";
import {
  User,
  Mail,
  // eslint-disable-next-line no-unused-vars
  MapPin,
  Store,
  Plus,
  X,
  Upload,
} from "lucide-react";

export default function Profile() {
  const { user } = useAuth();

  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    price: "",
    brand: "",
    count: "1",
    category: "computer",
    product_img: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("brand", form.brand);
      formData.append("count", form.count);
      formData.append("category", form.category);

      if (form.product_img) {
        formData.append("product_img", form.product_img);
      }

      await createProduct(formData);

      setMessage("Mahsulot muvaffaqiyatli qo‘shildi!");

      setForm({
        name: "",
        price: "",
        brand: "",
        count: "1",
        category: "computer",
        product_img: null,
      });

      e.target.reset();
      setModalOpen(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Mahsulot qo‘shishda xatolik yuz berdi"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <p className="text-sm text-blue-600 font-semibold">
            ACCOUNT
          </p>
          <h1 className="text-3xl font-bold mt-2">
            My Profile
          </h1>
          <p className="text-slate-500 mt-2">
            Shaxsiy ma'lumotlaringiz va account sozlamalari.
          </p>
        </div>

        {message && (
          <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-5">
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-[280px_1fr] gap-6">

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
            <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-600 grid place-items-center mx-auto">
              <User size={42} />
            </div>

            <h2 className="text-xl font-bold mt-4">
              {user.name}
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              {user.email}
            </p>

            <span className="inline-block mt-4 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold capitalize">
              {user.role}
            </span>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold mb-6">
              Account Information
            </h2>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-3 rounded-xl">
                  <User />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Full name</p>
                  <p className="font-semibold">{user.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-3 rounded-xl">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-semibold">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-3 rounded-xl">
                  <Store />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Account role</p>
                  <p className="font-semibold capitalize">
                    {user.role}
                  </p>
                </div>
              </div>
            </div>

            {user.role === "seller" && (
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold">
                      Seller Center
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Do‘koningizga yangi mahsulot qo‘shing.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setError("");
                      setMessage("");
                      setModalOpen(true);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
                  >
                    <Plus size={20} />
                    Mahsulot qo‘shish
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl p-6">

            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  Yangi mahsulot
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Mahsulot ma'lumotlarini kiriting.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block font-medium mb-2">
                  Mahsulot nomi
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  minLength={3}
                  maxLength={50}
                  placeholder="Masalan: MacBook Pro"
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-2">
                    Narxi
                  </label>
                  <input
                    name="price"
                    type="number"
                    value={form.price}
                    onChange={handleChange}
                    required
                    min="500"
                    max="1000000"
                    placeholder="150000"
                    className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">
                    Brend
                  </label>
                  <input
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    required
                    minLength={3}
                    maxLength={50}
                    placeholder="Apple"
                    className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-2">
                    Kategoriya
                  </label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl p-3 bg-white"
                  >
                    <option value="computer">Computer</option>
                    <option value="phone">Phone</option>
                    <option value="watch">Watch</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium mb-2">
                    Ombordagi soni
                  </label>
                  <input
                    name="count"
                    type="number"
                    value={form.count}
                    onChange={handleChange}
                    required
                    min="0"
                    className="w-full border border-slate-200 rounded-xl p-3"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Mahsulot rasmi
                </label>

                <label className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:border-blue-500">
                  <Upload className="text-slate-400" size={30} />
                  <span className="text-sm text-slate-600">
                    {form.product_img
                      ? form.product_img.name
                      : "Rasm tanlash (JPG, PNG)"}
                  </span>
                  <input
                    type="file"
                    name="product_img"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handleChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 border border-slate-200 rounded-xl p-3 font-semibold"
                >
                  Bekor qilish
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-3 font-semibold disabled:opacity-50"
                >
                  {loading ? "Yuklanmoqda..." : "Saqlash"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
