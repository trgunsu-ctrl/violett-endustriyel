import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-[#C71AA6]/30">

      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">

        {/* Sol Taraf */}

        <div className="flex items-center gap-4">

          <Image
            src="/logo.png"
            alt="VIOLETT"
            width={100}
            height={100}
          />

          <div>

            <h1 className="text-3xl font-bold tracking-wider text-[#C71AA6]">
              VIOLETT
            </h1>

            <p className="text-sm text-gray-300">
              Endüstriyel Mutfak & Temizlik Ekipmanları
            </p>

          </div>

        </div>

        {/* Sağ Taraf */}

        <nav className="hidden md:flex items-center gap-8 text-white">

          <a href="/" className="hover:text-[#C71AA6] transition">
  Ana Sayfa
</a>

          <a href="/kurumsal" className="hover:text-[#C71AA6] transition">
  Kurumsal
</a>

          <a href="/kataloglar" className="hover:text-[#C71AA6] transition">
  Kataloglar
</a>

          <a href="/projeler" className="hover:text-[#C71AA6] transition">
  Projeler
</a>

          <a href="/iletisim" className="hover:text-[#C71AA6] transition">
  İletişim
</a>

          <button className="bg-[#C71AA6] hover:bg-[#E232C7] px-6 py-3 rounded-xl font-semibold transition duration-300 shadow-lg">
            Teklif Al
          </button>

        </nav>

      </div>

    </header>
  );
}
