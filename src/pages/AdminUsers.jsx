
import { useEffect, useState } from "react";
import {
  Users,
  Store,
  ShieldCheck,
  Trash2,
  Search,
  RefreshCw,
} from "lucide-react";

import {
  getAllUsers,
  changeUserRole,
  deleteUser,
} from "../api/adminApi";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllUsers();

      setUsers(response.data.AllStudents || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Userlarni olishda xato"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers();
  }, []);

  const handleRoleChange = async (id, role) => {
    try {
      await changeUserRole(id, role);

      setUsers((prev) =>
        prev.map((user) =>
          user._id === id ? { ...user, role } : user
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Role o'zgartirilmadi"
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Ushbu foydalanuvchini o'chirmoqchimisiz?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(id);

      setUsers((prev) =>
        prev.filter((user) => user._id !== id)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "User o'chirilmadi"
      );
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const sellers = users.filter(
    (user) => user.role === "seller"
  ).length;

  const admins = users.filter(
    (user) => user.role === "admin"
  ).length;

  const stats = [
    {
      title: "Jami foydalanuvchilar",
      value: users.length,
      icon: Users,
    },
    {
      title: "Sellerlar",
      value: sellers,
      icon: Store,
    },
    {
      title: "Adminlar",
      value: admins,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-wrap justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Foydalanuvchilarni boshqarish
            </p>
          </div>

          <button
            onClick={fetchUsers}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Yangilash
          </button>
        </div>

        {/* Statistics */}

        <div className="grid sm:grid-cols-3 gap-5 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white p-6 rounded-2xl border border-slate-200"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-slate-500 text-sm">
                      {stat.title}
                    </p>
                    <h2 className="text-3xl font-bold mt-2">
                      {stat.value}
                    </h2>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-xl text-blue-600">
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Users Table */}

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

          <div className="p-5 border-b flex flex-wrap justify-between gap-4">
            <h2 className="font-bold text-xl">
              Users management
            </h2>

            <div className="flex items-center bg-slate-100 rounded-xl px-4 py-2">
              <Search size={18} className="text-slate-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="User qidirish..."
                className="bg-transparent outline-none px-2"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-500">
              Yuklanmoqda...
            </div>
          ) : error ? (
            <div className="p-12 text-center text-red-500">
              {error}
            </div>
          ) : (
            <div className="overflow-x-auto">

              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-4">User</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Sana</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-4 font-semibold">
                        {user.name}
                      </td>

                      <td className="p-4 text-slate-500">
                        {user.email}
                      </td>

                      <td className="p-4">
                        {user.role === "admin" ? (
                          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                            Admin
                          </span>
                        ) : (
                          <select
                            value={user.role}
                            onChange={(e) =>
                              handleRoleChange(
                                user._id,
                                e.target.value
                              )
                            }
                            className="border rounded-lg p-2 outline-none"
                          >
                            <option value="user">User</option>
                            <option value="seller">Seller</option>
                          </select>
                        )}
                      </td>

                      <td className="p-4 text-slate-500">
                        {new Date(
                          user.createdAt
                        ).toLocaleDateString()}
                      </td>

                      <td className="p-4">
                        {user.role !== "admin" && (
                          <button
                            onClick={() =>
                              handleDelete(user._id)
                            }
                            className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                            title="O'chirish"
                          >
                            <Trash2 size={19} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <p className="p-8 text-center text-slate-500">
                  User topilmadi
                </p>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
