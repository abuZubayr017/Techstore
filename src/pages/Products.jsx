
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import { getProducts } from "../api/productApi";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(
    searchParams.get("category") || "all"
  );
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Mahsulotlarni yuklashda xatolik"
        );
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products.filter(
      (product) => product.isActive !== false
    );

    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        `${product.name} ${product.brand} ${product.category}`
          .toLowerCase()
          .includes(query)
      );
    }

    if (sort === "cheap") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "expensive") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [products, category, search, sort]);

  const changeCategory = (value) => {
    setCategory(value);

    if (value === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-400 font-bold text-sm">
            TECHSTORE COLLECTION
          </p>

          <h1 className="text-4xl md:text-5xl font-black mt-3">
            Barcha mahsulotlar
          </h1>

          <p className="text-slate-400 mt-4">
            O‘zingizga kerakli texnikani toping.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-[250px_1fr] gap-8">

          {/* FILTER SIDEBAR */}
          <aside className="bg-white rounded-2xl border border-slate-200 p-6 h-fit">
            <div className="flex items-center gap-2 mb-6">
              <SlidersHorizontal size={20} />
              <h2 className="font-bold text-lg">Filterlar</h2>
            </div>

            <h3 className="font-semibold mb-3">
              Kategoriya
            </h3>

            <div className="space-y-3">
              {[
                ["all", "Barchasi"],
                ["computer", "Kompyuter"],
                ["phone", "Telefon"],
                ["watch", "Soat"],
              ].map(([value, label]) => (
                <label
                  key={value}
                  className="flex items-center gap-3 cursor-pointer text-slate-600"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={category === value}
                    onChange={() => changeCategory(value)}
                    className="accent-blue-600"
                  />
                  {label}
                </label>
              ))}
            </div>

            <div className="border-t border-slate-100 mt-6 pt-6">
              <h3 className="font-semibold mb-3">
                Saralash
              </h3>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="newest">Yangi mahsulotlar</option>
                <option value="cheap">Arzonidan qimmatiga</option>
                <option value="expensive">Qimmatidan arzonga</option>
              </select>
            </div>
          </aside>

          {/* PRODUCTS */}
          <section>
            <div className="flex flex-col sm:flex-row gap-4 justify-between mb-7">
              <div>
                <h2 className="text-2xl font-bold">
                  Mahsulotlar
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                  {filteredProducts.length} ta mahsulot topildi
                </p>
              </div>

              <div className="relative sm:w-80">
                <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Mahsulot qidirish..."
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-20 text-center text-slate-500">
                Yuklanmoqda...
              </div>
            ) : error ? (
              <div className="bg-red-50 text-red-600 p-5 rounded-xl">
                {error}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white border rounded-2xl p-12 text-center">
                <h3 className="text-xl font-bold">
                  Mahsulot topilmadi
                </h3>
                <p className="text-slate-500 mt-2">
                  Qidiruv yoki filter shartlarini o‘zgartiring.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
