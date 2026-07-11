import Partners from "../components/Partners";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}

      <main
        className="pt-24 min-h-screen bg-cover bg-center relative text-white flex items-center justify-center"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 text-center max-w-4xl px-6">

          <h1 className="text-5xl md:text-7xl font-black leading-tight drop-shadow-2xl">
            Profesyonel
            <br />
            <span className="text-[#C71AA6]">
              Endüstriyel Mutfak
            </span>
            <br />
            Çözümleri
          </h1>

          <p className="mt-8 text-xl text-gray-300">
            Restoran, Otel, Cafe, Hastane ve Fabrikalar için
            anahtar teslim endüstriyel mutfak projeleri.
          </p>

          <div className="mt-10 flex justify-center gap-4">

            <a
  href="/kataloglar"
  className="bg-[#C71AA6] hover:bg-[#E232C7] px-8 py-4 rounded-xl transition"
>
  Ürünleri İncele
</a>

            <a
  href="/iletisim#teklif"
  className="border border-[#C71AA6] hover:bg-[#C71AA6] px-8 py-4 rounded-xl transition"
>
  Teklif Al
</a>
          </div>

        </div>
      </main>

      {/* NEDEN VIOLETT */}

      <section className="bg-[#0B0B0B] py-28">

        <div className="max-w-7xl mx-auto px-8">

          <h2 className="text-5xl font-bold text-center text-white">
            Neden
            <span className="text-[#C71AA6]"> VIOLETT?</span>
          </h2>

          <p className="text-center text-gray-400 mt-6 mb-20">
            Endüstriyel mutfak projelerinde güvenilir çözüm ortağınız.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-[#151515] rounded-3xl p-8 border border-[#C71AA6]/20 hover:border-[#C71AA6] hover:-translate-y-2 duration-300">

              <div className="text-5xl mb-6">🏭</div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Kendi Üretim
              </h3>

              <p className="text-gray-400">
                Kendi üretim tesislerimizde kaliteli endüstriyel mutfak ekipmanları üretiyoruz.
              </p>

            </div>

            <div className="bg-[#151515] rounded-3xl p-8 border border-[#C71AA6]/20 hover:border-[#C71AA6] hover:-translate-y-2 duration-300">

              <div className="text-5xl mb-6">🤝</div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Yetkili Bayilik
              </h3>

              <p className="text-gray-400">
                Dünyaca ünlü markaların yetkili satış ve çözüm ortağıyız.
              </p>

            </div>

            <div className="bg-[#151515] rounded-3xl p-8 border border-[#C71AA6]/20 hover:border-[#C71AA6] hover:-translate-y-2 duration-300">

              <div className="text-5xl mb-6">📐</div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Projelendirme
              </h3>

              <p className="text-gray-400">
                Keşif, projelendirme, üretim ve montaj süreçlerini tek noktadan yönetiyoruz.
              </p>

            </div>

            <div className="bg-[#151515] rounded-3xl p-8 border border-[#C71AA6]/20 hover:border-[#C71AA6] hover:-translate-y-2 duration-300">

              <div className="text-5xl mb-6">🚛</div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Türkiye Geneli Hizmet
              </h3>

              <p className="text-gray-400">
                Adana merkezli ekibimizle Türkiye'nin dört bir yanına hizmet veriyoruz.
              </p>

            </div>

          </div>

        </div>

      </section>
      <Partners />

    </>
  );
}