
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  Menu,
  X,
  LogOut,
  // eslint-disable-next-line no-unused-vars
  Package,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const navLinks = [
  { title: "Bosh sahifa", path: "/" },
  { title: "Mahsulotlar", path: "/products" },
  { title: "Yangiliklar", path: "/news" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `font-medium transition ${
      isActive
        ? "text-blue-600"
        : "text-slate-600 hover:text-blue-600"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-20 flex items-center justify-between gap-5">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl">
              T
            </div>

            <span className="text-2xl font-black tracking-tight">
              Tech<span className="text-blue-600">Store</span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkClass}
              >
                {link.title}
              </NavLink>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/cart"
              className="relative p-3 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition"
              title="Savat"
            >
              <ShoppingCart size={21} />
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 bg-slate-100 hover:bg-blue-50 px-4 py-2.5 rounded-xl transition"
                >
                  <User size={19} className="text-blue-600" />

                  <span className="font-semibold text-sm max-w-28 truncate">
                    {user.name}
                  </span>
                </Link>

                {user.role === "admin" && (
                  <Link
                    to="/admin/users"
                    className="p-3 bg-slate-100 hover:bg-blue-50 rounded-xl text-blue-600"
                    title="Admin panel"
                  >
                    <ShieldCheck size={20} />
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="p-3 rounded-xl text-red-500 hover:bg-red-50 transition"
                  title="Chiqish"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2.5 font-semibold text-slate-700 hover:text-blue-600"
                >
                  Kirish
                </Link>

                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold transition"
                >
                  Ro‘yxatdan o‘tish
                </Link>
              </div>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 py-5 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block font-medium ${
                    isActive ? "text-blue-600" : "text-slate-600"
                  }`
                }
              >
                {link.title}
              </NavLink>
            ))}

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-slate-600 font-medium"
            >
              <ShoppingCart size={19} />
              Savat
            </Link>

            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 text-slate-600 font-medium"
                >
                  <User size={19} />
                  Profil
                </Link>

                {user.role === "admin" && (
                  <Link
                    to="/admin/users"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-blue-600 font-medium"
                  >
                    <ShieldCheck size={19} />
                    Admin panel
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-500 font-medium"
                >
                  <LogOut size={19} />
                  Chiqish
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-blue-600 font-semibold"
                >
                  Kirish
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="text-blue-600 font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
