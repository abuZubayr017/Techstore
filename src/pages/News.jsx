
import {
  Cpu,
  Smartphone,
  Laptop,
  Watch,
  ArrowUpRight,
  CalendarDays,
  Newspaper,
} from "lucide-react";

const news = [
  {
    id: 1,
    category: "Kompyuterlar",
    title: "Yangi avlod protsessorlari: unumdorlik yanada oshmoqda",
    description:
      "Zamonaviy protsessorlar yuqori tezlik, energiya samaradorligi va sun'iy intellekt imkoniyatlari bilan ajralib turmoqda.",
    date: "2026-12-01",
    icon: Cpu,
    color: "bg-blue-100 text-blue-600",
    image:
      "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    category: "Smartfonlar",
    title: "Smartfon tanlashda nimalarga e'tibor berish kerak?",
    description:
      "Kamera, batareya, protsessor va ekran sifati smartfon tanlashdagi eng muhim jihatlardan hisoblanadi.",
    date: "2026-12-02",
    icon: Smartphone,
    color: "bg-purple-100 text-purple-600",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    category: "Noutbuklar",
    title: "Dasturchilar uchun noutbuk tanlash bo'yicha qo'llanma",
    description:
      "Dasturlash uchun RAM, SSD, protsessor va ekran xususiyatlarini qanday tanlash kerak?",
    date: "2026-12-03",
    icon: Laptop,
    color: "bg-green-100 text-green-600",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    category: "Aqlli soatlar",
    title: "Aqlli soatlar kundalik hayotda qanday yordam beradi?",
    description:
      "Smartwatch qurilmalari bildirishnomalar, sport rejimlari va kundalik qulayliklarni birlashtiradi.",
    date: "2026-12-04",
    icon: Watch,
    color: "bg-orange-100 text-orange-600",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80",
  },
];

export default function News() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-900 to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 text-blue-300 mb-4">
            <Newspaper size={25} />
            <span className="font-semibold uppercase tracking-wider text-sm">
              TechStore News
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold max-w-2xl">
            Texnologiya olamidagi so'nggi yangiliklar
          </h1>

          <p className="text-gray-300 mt-5 max-w-xl leading-relaxed">
            Kompyuterlar, smartfonlar, aqlli soatlar va boshqa zamonaviy
            texnologiyalar haqida foydali maqolalar va tavsiyalar.
          </p>
        </div>
      </section>

      {/* News list */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              So'nggi maqolalar
            </h2>
            <p className="text-gray-500 mt-1">
              Texnologiyalar haqida foydali ma'lumotlar
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {news.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition group"
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-white/95 text-gray-800 text-xs font-semibold px-3 py-2 rounded-full">
                    {item.category}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                      <Icon size={21} />
                    </div>

                    <span className="flex items-center gap-2 text-xs text-gray-400">
                      <CalendarDays size={14} />
                      {new Date(item.date).toLocaleDateString("uz-UZ")}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed mt-3">
                    {item.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <span className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm">
                      Maqola haqida
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bottom section */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <div className="bg-blue-600 rounded-2xl p-8 sm:p-10 text-white">
          <h2 className="text-2xl font-bold">
            Texnologiyalardan xabardor bo'ling!
          </h2>

          <p className="text-blue-100 mt-3 max-w-xl">
            TechStore orqali zamonaviy qurilmalar va texnologiyalar
            haqidagi yangiliklarni kuzatib boring.
          </p>
        </div>
      </section>
    </div>
  );
}
