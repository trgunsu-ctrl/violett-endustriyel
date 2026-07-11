import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
export default function Iletisim() {
  return (
    <main className="min-h-screen bg-black py-24 text-white">
      <div className="max-w-7xl mx-auto px-8">

        {/* Başlık */}
        <div className="text-center mb-24">
          <span className="text-fuchsia-500 uppercase tracking-[6px] text-sm font-semibold">
            VIOLETT
          </span>

          <h1 className="text-5xl md:text-6xl font-black mt-4">
            İletişim
          </h1>

          <p className="text-gray-400 text-lg mt-6 max-w-3xl mx-auto leading-8">
            Sorularınız, teklifleriniz ve iş birlikleri için bizimle
            iletişime geçebilirsiniz.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Sol Taraf */}
          <div
  id="teklif"
  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10"
>
            <h2 className="text-3xl font-bold mb-4">
              İletişim Bilgileri
            </h2>

            <div className="w-20 h-1 bg-fuchsia-500 rounded-full mb-10"></div>

            <div className="space-y-8">

              <div>
                <h3 className="flex items-center gap-2 text-fuchsia-500 font-semibold mb-2">
  <Phone size={20} />
  Telefon
</h3>

                <div className="space-y-2">

                  <a
                    href="tel:+905323931826"
                    className="block text-gray-300 hover:text-fuchsia-500 transition"
                  >
                    0532 393 18 26
                  </a>

                  <a
                    href="tel:+905358449310"
                    className="block text-gray-300 hover:text-fuchsia-500 transition"
                  >
                    0535 844 93 10
                  </a>

                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-fuchsia-500 font-semibold mb-2">
  <MessageCircle size={20} />
  WhatsApp
</h3>
                <a
                  href="https://wa.me/905323931826"
                  target="_blank"
                  className="text-gray-300 hover:text-fuchsia-500 transition"
                >
                  WhatsApp üzerinden bizimle iletişime geçin →
                </a>

              </div>

              <div>
                <h3  className="flex items-center gap-2 text-fuchsia-500 font-semibold mb-2">
  <Mail size={20} />
  E-Posta
</h3>

                <div className="space-y-2">

                  <a
                    href="mailto:tr.gunsu@gmail.com"
                    className="block text-gray-300 hover:text-fuchsia-500 transition"
                  >
                    tr.gunsu@gmail.com
                  </a>

                  <a
                    href="mailto:mokuslak@hotmail.com"
                    className="block text-gray-300 hover:text-fuchsia-500 transition"
                  >
                    mokuslak@hotmail.com
                  </a>

                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-fuchsia-500 font-semibold mb-2">
  <MapPin size={20} />
  Adres
</h3>

                <p className="text-gray-300 leading-8">
                  Yeşiloba Mahallesi
                  <br />
                  46257 Sokak No:7/20
                  <br />
                  Oto Sanayi Sitesi İçi
                  <br />
                  Seyhan / Adana
                  <br />
                  Türkiye
                </p>

              </div>

            </div>

          </div>

          {/* Sağ Taraf */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

            <h2 className="text-3xl font-bold mb-4">
              Bize Yazın
            </h2>

            <div className="w-20 h-1 bg-fuchsia-500 rounded-full mb-10"></div>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Ad Soyad"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-fuchsia-500 transition"
              />

              <input
                type="email"
                placeholder="E-Posta"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-fuchsia-500 transition"
              />

              <input
                type="tel"
                placeholder="Telefon"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-fuchsia-500 transition"
              />
              <textarea
                rows={6}
                placeholder="Mesajınız"
                className="w-full bg-black border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-fuchsia-500 transition resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 transition py-4 rounded-xl font-bold"
              >
                Mesaj Gönder
              </button>

            </form>

          </div>

        </div>

        {/* Harita */}
        <div className="mt-16 bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">

          <h2 className="text-3xl font-bold mb-4">
            Konumumuz
          </h2>

          <div className="w-20 h-1 bg-fuchsia-500 rounded-full mx-auto mb-8"></div>

          <p className="text-gray-400 text-lg">
            Google Haritalar konumumuz onaylandıktan sonra burada interaktif harita görüntülenecektir.
          </p>

        </div>

      </div>
    </main>
  );
}