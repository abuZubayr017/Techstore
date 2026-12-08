
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Clock,
  CheckCircle2,
  Truck,
  XCircle,
  LoaderCircle,
  ShoppingBag,
} from "lucide-react";
import api from "../api/axios";

const formatPrice = (price) =>
  new Intl.NumberFormat("uz-UZ").format(price || 0) + " so'm";

const statusInfo = {
  pending: {
    label: "Kutilmoqda",
    icon: Clock,
    style: "bg-yellow-100 text-yellow-700",
  },
  processing: {
    label: "Tayyorlanmoqda",
    icon: Package,
    style: "bg-blue-100 text-blue-700",
  },
  shipped: {
    label: "Yo'lda",
    icon: Truck,
    style: "bg-purple-100 text-purple-700",
  },
  delivered: {
    label: "Yetkazildi",
    icon: CheckCircle2,
    style: "bg-green-100 text-green-700",
  },
  cancelled: {
    label: "Bekor qilindi",
    icon: XCircle,
    style: "bg-red-100 text-red-700",
  },
};

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/orders/my-orders");

        const result =
          response.data.data ||
          response.data.orders ||
          [];

        setOrders(Array.isArray(result) ? result : []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Buyurtmalarni yuklashda xatolik yuz berdi"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoaderCircle size={40} className="animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Mening buyurtmalarim
          </h1>
          <p className="text-gray-500 mt-2">
            Xaridlaringiz va buyurtmalaringiz holatini kuzating.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="bg-white rounded-2xl p-10 text-center border border-gray-100">
            <ShoppingBag size={60} className="mx-auto text-gray-300 mb-4" />

            <h2 className="text-xl font-bold text-gray-800">
              Hozircha buyurtmalar yo'q
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Mahsulotlarni tanlab, birinchi buyurtmangizni bering.
            </p>

            <Link
              to="/products"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Mahsulotlarni ko'rish
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {orders.map((order) => {
            const status =
              statusInfo[order.status] || statusInfo.pending;

            const StatusIcon = status.icon;

            return (
              <div
                key={order._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="p-5 sm:p-6 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-500">
                      Buyurtma raqami
                    </p>
                    <p className="font-bold text-gray-900 mt-1">
                      #{order._id?.slice(-8).toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString("uz-UZ")
                        : ""}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold ${status.style}`}>
                      <StatusIcon size={16} />
                      {status.label}
                    </span>

                    <p className="font-bold text-blue-600 mt-2">
                      {formatPrice(order.totalPrice)}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Buyurtma mahsulotlari
                  </h3>

                  <div className="space-y-4">
                    {(order.items || []).map((item, index) => {
                      const product = item.product || item;

                      return (
                        <div
                          key={item._id || product._id || index}
                          className="flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-gray-800">
                              {item.name || product.name || "Mahsulot"}
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                              {item.quantity} dona
                            </p>
                          </div>

                          <p className="font-semibold text-gray-800 whitespace-nowrap">
                            {formatPrice(
                              (item.price || product.price || 0) *
                              (item.quantity || 1)
                            )}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {order.shippingAddress && (
                    <div className="mt-5 pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-500">
                        Yetkazib berish manzili
                      </p>
                      <p className="text-gray-800 mt-1">
                        {order.shippingAddress}
                      </p>
                    </div>
                  )}

                  {order.phone && (
                    <p className="text-sm text-gray-500 mt-2">
                      Telefon: {order.phone}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
