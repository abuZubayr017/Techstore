
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Monitor,
  Smartphone,
  Watch,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

import { getProducts } from "../api/productApi";
import ProductCard from "../components/ProductCard";

const categories = [
  {
    title: "Kompyuterlar",
    value: "computer",
    description: "Kuchli kompyuter va noutbuklar",
    icon: Monitor,
  },
  {
    title: "Smartfonlar",
    value: "phone",
    description: "Zamonaviy smartfonlar",
    icon: Smartphone,
  },
  {
    title: "Soatlar",
    value: "watch",
    description: "Smart va klassik soatlar",
    icon: Watch,
  },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data.data || []);
      } catch (error) {
        console.error("Products loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const latestProducts = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) -
        new Date(a.createdAt || 0)
    )
    .slice(0, 8);

  return (
    <div className="bg-slate-50">

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 pt-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white min-h-[430px] flex items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-blue-950/50" />

          <div className="relative z-10 max-w-2xl p-8 md:p-16">
            <span className="inline-flex bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold">
              TECHSTORE — TECHNOLOGY STORE
            </span>

            <h1 className="text-4xl md:text-6xl font-black leading-tight mt-6">
              Texnologiya bilan
              <span className="text-blue-400"> kelajakni </span>
              yarat!
            </h1>

            <p className="text-slate-300 mt-6 text-lg max-w-lg">
              Kompyuterlar, smartfonlar va smart soatlarni
              qulay narxlarda TechStore orqali xarid qiling.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-xl font-bold flex items-center gap-2 transition"
              >
                Xarid qilish
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/news"
                className="border border-white/30 hover:bg-white/10 px-7 py-4 rounded-xl font-bold transition"
              >
                Yangiliklar
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex absolute right-12 top-0 bottom-0 items-center justify-center">
            <div className="w-80 h-80 rounded-full bg-blue-600/20 blur-3xl absolute" />
            <Monitor
              size={250}
              strokeWidth={0.8}
              className="relative text-blue-300"
            />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-blue-600 font-bold text-sm">
              KATEGORIYALAR
            </p>
            <h2 className="text-3xl font-black mt-2">
              Nimalar izlayapsiz?
            </h2>
          </div>

          <Link
            to="/products"
            className="hidden sm:flex items-center gap-2 text-blue-600 font-semibold"
          >
            Barchasi
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.value}
                to={`/products?category=${category.value}`}
                className="bg-white border border-slate-200 rounded-2xl p-7 hover:border-blue-400 hover:shadow-lg transition group"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                  <Icon size={28} />
                </div>

                <h3 className="text-xl font-bold mt-5">
                  {category.title}
                </h3>

                <p className="text-slate-500 mt-2">
                  {category.description}
                </p>

                <div className="flex items-center gap-2 text-blue-600 font-semibold mt-5">
                  Ko‘rish
                  <ArrowRight size={18} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-blue-600 font-bold text-sm">
              YANGI KELGANLAR
            </p>
            <h2 className="text-3xl font-black mt-2">
              Yangi mahsulotlar
            </h2>
          </div>

          <Link
            to="/products"
            className="text-blue-600 font-semibold flex items-center gap-2"
          >
            Barchasini ko‘rish
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-16 text-slate-500">
            Mahsulotlar yuklanmoqda...
          </div>
        ) : latestProducts.length === 0 ? (
          <div className="bg-white border rounded-2xl p-12 text-center text-slate-500">
            Hozircha mahsulotlar mavjud emas.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      {/* BENEFITS */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-12 grid sm:grid-cols-3 gap-8">
          <div className="flex gap-4 items-center">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl">
              <Truck size={28} />
            </div>
            <div>
              <h3 className="font-bold">Tezkor yetkazib berish</h3>
              <p className="text-sm text-slate-500 mt-1">
                Buyurtmangizni qulay yetkazib beramiz
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h3 className="font-bold">Ishonchli xarid</h3>
              <p className="text-sm text-slate-500 mt-1">
                Sifatli mahsulotlar va xizmat
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="bg-blue-50 text-blue-600 p-4 rounded-xl">
              <Headphones size={28} />
            </div>
            <div>
              <h3 className="font-bold">Qo‘llab-quvvatlash</h3>
              <p className="text-sm text-slate-500 mt-1">
                Savollaringiz bo‘yicha yordam
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
