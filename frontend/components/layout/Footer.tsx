import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white/60 py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/8">
          {/* Brand */}
          <div className="flex flex-col items-start gap-5 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden ring-1 ring-white/15 transition-transform group-hover:scale-105">
                <Image src="/images/logo.jpg" alt="Zorbox Logo" fill className="object-cover" />
              </div>
              <span className="font-serif text-xl text-white">Zorbox</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-[220px] text-white/40">
              The finest cafe and restobar experience in Davao Oriental. A sanctuary of taste.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://www.facebook.com/profile.php?id=100069937539605"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook — Cateel"
                className="w-9 h-9 rounded-full ring-1 ring-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all"
              >
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/Zorboxbaganga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook — Baganga"
                className="w-9 h-9 rounded-full ring-1 ring-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all"
              >
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.18em] uppercase mb-6">Navigate</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {[
                { label: "Our Story", href: "#about" },
                { label: "Locations", href: "#branches" },
                { label: "Menu", href: "#menu" },
                { label: "Services", href: "#reserve" },
                { label: "Testimonials", href: "#testimonials" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="hover:text-white transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cateel Branch */}
          <div>
            <h4 className="text-gold text-xs font-bold tracking-[0.18em] uppercase mb-6">
              Cateel Branch
            </h4>
            <p className="text-sm leading-relaxed mb-3 text-white/40">
              Purok 5, Poblacion<br />
              Cateel, Davao Oriental
            </p>
            <p className="text-sm text-white/60">8:00 AM – 10:00 PM Daily</p>
            <p className="text-xs mt-2 text-white/30">0948 117 6541</p>
          </div>

          {/* Baganga Branch */}
          <div>
            <h4 className="text-gold text-xs font-bold tracking-[0.18em] uppercase mb-6">
              Baganga Branch
            </h4>
            <p className="text-sm leading-relaxed mb-3 text-white/40">
              National Highway<br />
              Baganga, Davao Oriental
            </p>
            <p className="text-sm text-white/60">10:00 AM – 11:00 PM Daily</p>
            <p className="text-xs mt-2 text-white/30">0965 657 8320</p>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {year} Zorbox Cafe &amp; Restobar. All rights reserved.
          </p>
          <p className="text-xs text-white/20 italic font-serif">
            A sanctuary of taste in Davao Oriental.
          </p>
        </div>
      </div>
    </footer>
  );
}
