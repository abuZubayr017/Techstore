
import { Link } from "react-router-dom";
import {
  Monitor,
  Smartphone,
  Watch,
  Globe,
  Send,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* LOGO */}
          <div>
            <Link to="/" className="text-2xl font-black">
              Tech<span className="text-blue-500">Store</span>
            </Link>

            <p className="text-slate-400 mt-5 leading-7">
              Eng so‘nggi texnologiyalar va sifatli
              elektronika mahsulotlari bir joyda.
              TechStore bilan xarid qilish oson!
            </p>

            <div className="flex gap-3 mt-6">
              <a href="#" aria-label="Facebook" className="p-3 rounded-xl bg-white/10 hover:bg-blue-600 transition">
                <Globe size={19} />
              </a>

              <a href="#" aria-label="Instagram" className="p-3 rounded-xl bg-white/10 hover:bg-blue-600 transition">
                <Globe size={19} />
              </a>

              <a href="#" aria-label="Telegram" className="p-3 rounded-xl bg-white/10 hover:bg-blue-600 transition">
                <Send size={19} />
              </a>
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Sahifalar
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li><Link to="/" className="hover:text-white">Bosh sahifa</Link></li>
              <li><Link to="/products" className="hover:text-white">Mahsulotlar</Link></li>
              <li><Link to="/news" className="hover:text-white">Yangiliklar</Link></li>
              <li><Link to="/profile" className="hover:text-white">Profil</Link></li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Kategoriyalar
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li className="flex items-center gap-2">
                <Monitor size={17} />
                Kompyuterlar
              </li>
              <li className="flex items-center gap-2">
                <Smartphone size={17} />
                Smartfonlar
              </li>
              <li className="flex items-center gap-2">
                <Watch size={17} />
                Smart soatlar
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-bold text-lg mb-5">
              Bog‘lanish
            </h3>

            <div className="space-y-3 text-slate-400">
              <p>Email: support@techstore.uz</p>
              <p>Telefon: +998 90 000 00 00</p>
              <p>Manzil: Toshkent, O‘zbekiston</p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} TechStore. Barcha huquqlar himoyalangan.</p>
          <p>Made with ❤️ for technology lovers</p>
        </div>

      </div>
    </footer>
  );
}
