"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const menuItems = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/kurumsal", label: "Kurumsal" },
    { href: "/kataloglar", label: "Kataloglar" },
    { href: "/projeler", label: "Projeler" },
    { href: "/iletisim", label: "İletişim" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-fuchsia-600/30">
      <div className="max-w-7xl mx-auto h-24 px-8 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="VIOLETT"
            width={85}
            height={85}
            priority
          />

          <div>
            <h1 className="text-3xl font-bold tracking-wider text-fuchsia-500">
              VIOLETT
            </h1>

            <p className="text-sm text-gray-300">
              Endüstriyel Mutfak & Temizlik Ekipmanları
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">

          {menuItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-medium transition duration-300 ${
                  active
                    ? "text-fuchsia-500"
                    : "text-white hover:text-fuchsia-500"
                }`}
              >
                {item.label}

                <span
                  className={`absolute left-0 -bottom-2 h-[2px] bg-fuchsia-500 transition-all duration-300 ${
                    active ? "w-full" : "w-0 hover:w-full"
                  }`}
                />
              </Link>
            );
          })}

          <Link
            href="/iletisim#teklif"
            className="bg-fuchsia-600 hover:bg-fuchsia-700 px-6 py-3 rounded-xl font-semibold transition shadow-lg hover:shadow-fuchsia-500/40"
          >
            Teklif Al
          </Link>

        </nav>

      </div>
    </header>
  );
}