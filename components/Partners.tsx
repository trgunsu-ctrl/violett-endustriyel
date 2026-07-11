import Image from "next/image";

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

export default function Partners() {
  const logos = [...brands, ...brands];

  return (
    <section className="bg-black py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 mb-14">

        <h2 className="text-5xl font-bold text-center text-white">
          Çözüm <span className="text-fuchsia-500">Ortaklarımız</span>
        </h2>

        <p className="text-center text-gray-400 mt-5">
          Yetkili satışını gerçekleştirdiğimiz markalara tıklayarak kataloglarını inceleyebilirsiniz.
        </p>

      </div>

      <div className="overflow-hidden">

        <div className="flex w-max gap-8 animate-scroll">

          {logos.map((brand, index) => (

            <a
              key={index}
              href="#"
              className="w-[220px] h-[140px] bg-white rounded-2xl flex items-center justify-center shrink-0 hover:-translate-y-2 transition duration-300 shadow-lg hover:shadow-fuchsia-500/40"
            >

              <Image
                src={"/logos/" + brand + ".png"}
                alt={brand}
                width={170}
                height={90}
                className="object-contain max-h-20 w-auto"
              />

            </a>

          ))}

        </div>

      </div>

    </section>
  );
}