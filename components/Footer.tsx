import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-24">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Sol */}
          <div>

            <h2 className="text-3xl font-black text-fuchsia-500">
              VIOLETT
            </h2>

            <p className="text-gray-400 mt-5 leading-8">
              Kaliteli ürünler, profesyonel çözümler ve güvenilir hizmet
              anlayışıyla endüstriyel mutfak sektöründe işletmelere değer
              katıyoruz.
            </p>

          </div>

          {/* Menü */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              Hızlı Menü
            </h3>

            <div className="flex flex-col gap-4">

              <Link href="/" className="text-gray-400 hover:text-fuchsia-500 transition">
                Ana Sayfa
              </Link>

              <Link href="/kurumsal" className="text-gray-400 hover:text-fuchsia-500 transition">
                Kurumsal
              </Link>

              <Link href="/kataloglar" className="text-gray-400 hover:text-fuchsia-500 transition">
                Kataloglar
              </Link>

              <Link href="/iletisim" className="text-gray-400 hover:text-fuchsia-500 transition">
                İletişim
              </Link>

            </div>

          </div>

          {/* İletişim */}
          <div>

            <h3 className="text-xl font-bold text-white mb-6">
              İletişim
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3 text-gray-400">
                <Phone size={18} className="text-fuchsia-500" />
                <a href="tel:+905323931826" className="hover:text-fuchsia-500 transition">
                  0532 393 18 26
                </a>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <Mail size={18} className="text-fuchsia-500" />
                <a href="mailto:tr.gunsu@gmail.com" className="hover:text-fuchsia-500 transition">
                  tr.gunsu@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="text-fuchsia-500 mt-1" />
                <span>
                  Yeşiloba Mahallesi 46257 Sokak
                  <br />
                  No:7/20 Oto Sanayi Sitesi İçi
                  <br />
                  Seyhan / Adana
                </span>
              </div>

            </div>

          </div>

        </div>

        <div className="border-t border-zinc-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 VIOLETT Endüstriyel Mutfak. Tüm hakları saklıdır.
          </p>

          <p className="text-gray-600 text-sm">
            Designed & Developed by <span className="text-fuchsia-500">VIOLETT</span>
          </p>

        </div>

      </div>

    </footer>
  );
}