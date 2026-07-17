import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Images - Vertical Stripes */}
      <div className="absolute inset-0 z-0 flex w-full h-full">
        {[
          "/images/500092625_1609442227092949_2331626079785365988_n.jpg",
          "/images/516585792_1027387372935838_972184508047401450_n.jpg",
          "/images/500199748_1609441910426314_7326067207085299779_n.jpg",
          "/images/572486229_1119216087086299_4875388617787170231_n.jpg",
          "/images/572422028_1119219777085930_5779778511937510275_n.jpg",
          "/images/484916413_945596027781640_7748811180835739048_n.jpg",
        ].map((src, index) => (
          <div key={index} className="relative flex-1 h-full border-r border-black last:border-r-0">
            <Image
              src={src}
              alt={`Zorbox ambiance ${index + 1}`}
              fill
              priority
              className="object-cover"
              sizes="16vw"
            />
          </div>
        ))}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-8 text-center flex flex-col items-center justify-center pt-20">
        <p className="text-amber tracking-[0.3em] uppercase text-sm font-bold mb-4 drop-shadow-md">
          Taste the Difference
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black leading-[1.1] text-white uppercase tracking-tighter mb-6 drop-shadow-lg">
          Zorbox Cafe <br />
          <span className="text-amber">& Restobar</span>
        </h1>

        <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 drop-shadow-md">
          Experience artisanal drinks and signature dishes in a warm,
          unforgettable ambiance in the heart of Davao Oriental.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <Link
            href="#menu"
            className="w-full sm:w-auto bg-amber text-espresso px-8 py-4 rounded-md font-black tracking-widest text-sm hover:bg-white transition-colors shadow-lg shadow-amber/20"
          >
            VIEW MENU
          </Link>
          <Link
            href="#reserve"
            className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-black tracking-widest text-sm hover:bg-white hover:text-espresso transition-colors shadow-lg"
          >
            RESERVE A TABLE
          </Link>
        </div>
      </div>
      
      {/* Scroll indicator (optional, nice for full-bleed heroes) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <Link href="#about" aria-label="Scroll down">
          <svg className="w-6 h-6 text-white/50 hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
