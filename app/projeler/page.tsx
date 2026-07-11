export default function Projeler() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">

        <span className="text-fuchsia-500 uppercase tracking-[6px] text-sm font-semibold">
          VIOLETT
        </span>

        <h1 className="text-5xl md:text-6xl font-black mt-4">
          Projelerimiz
        </h1>

        <div className="w-24 h-1 bg-fuchsia-500 rounded-full mx-auto my-8"></div>

        <p className="text-xl text-gray-300 leading-9">
          Bu bölüm şu anda hazırlık aşamasındadır.
          <br />
          Tamamlanan projelerimiz ve referanslarımız çok yakında burada sizlerle buluşacaktır.
        </p>

        <a
          href="/iletisim#teklif"
          className="inline-block mt-12 bg-fuchsia-600 hover:bg-fuchsia-700 transition px-8 py-4 rounded-xl font-bold"
        >
          Bizimle İletişime Geçin
        </a>

      </div>
    </main>
  );
}