"use client";
import Image from "next/image";
import { motion } from "framer-motion";
const brands = [
  "oztiryakiler",
  "atalay",
  "atlas",
  "avatherm",
  "bogazici",
  "bonna",
  "bosfor",
  "empero",
  "epinox",
  "formel",
  "gural",
  "idfine",
  "kapp",
  "kismet",
  "kuleli2",
  "kulsan",
  "kutahya",
  "lugga",
  "pasabahce",
  "pimak",
  "remta",
  "robotcoupe",
  "tribeca",
  "yuksel",
  "zicco",
];

export default function Kataloglar() {
  return (
    <main className="min-h-screen bg-black py-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

  <span className="text-fuchsia-500 uppercase tracking-[6px] text-sm font-semibold">
    VIOLETT
  </span>

  <h1 className="text-5xl md:text-6xl font-black text-white mt-4">
    Kataloglar
  </h1>

  <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto leading-8">
    Çözüm ortağımız olan markaların güncel ürün kataloglarını
    inceleyebilir, ihtiyaç duyduğunuz ürünler hakkında detaylı bilgi alabilirsiniz.
  </p>

</div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {brands.map((brand, index) => (
            <motion.a
              key={brand}
              href={`/kataloglar/${brand}.pdf`}
              target="_blank"
              initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{
  duration: 0.5,
  delay: index * 0.08,
}}
             className="group relative overflow-hidden bg-white rounded-3xl p-10 min-h-[280px] flex flex-col justify-between items-center border border-gray-100 hover:border-fuchsia-500 hover:shadow-[0_40px_100px_rgba(192,38,211,0.45)] hover:-translate-y-3 transition-all duration-500"
            ><div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 via-transparent to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              <Image
                src={`/logos/${brand}.png`}
                alt={brand}
                width={180}
                height={90}
                className="relative z-10 object-contain h-24 w-auto transition-transform duration-300 group-hover:scale-110"
              />
              <div className="w-full h-px bg-gray-200 my-6"></div>

              <span className="relative z-10 mt-6 flex items-center gap-2 bg-fuchsia-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 group-hover:bg-fuchsia-700">
  İncele
  <span className="transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
</span>

           </motion.a>
          ))}

        </div>

      </div>
    </main>
  );
}