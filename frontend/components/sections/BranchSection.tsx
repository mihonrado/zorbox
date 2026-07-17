"use client";

import { useState } from "react";
import Image from "next/image";

type Branch = {
  id: string;
  label: string;
  image: string;
  name: string;
  address: string;
  hours: string;
  features: string[];
  phone: string;
  email: string;
  facebookUrl: string;
};

const branches: Branch[] = [
  {
    id: "cateel",
    label: "Cateel",
    image:
      "/images/572486229_1119216087086299_4875388617787170231_n.jpg",
    name: "Cateel — The Flagship Hearth",
    address: "Purok 5, Poblacion, Cateel, Davao Oriental",
    hours: "Open Daily · 8:00 AM – 10:00 PM",
    features: [
      "Specialty Espresso Bar",
      "Cozy Brick & Wood Interior",
      "Family-Friendly Dining",
    ],
    phone: "0948 117 6541",
    email: "zorboxcafeandrestobar2018@gmail.com",
    facebookUrl: "https://www.facebook.com/profile.php?id=100069937539605",
  },
  {
    id: "baganga",
    label: "Baganga",
    image:
      "/images/500227109_1609442530426252_4674342592852982036_n.jpg",
    name: "Baganga — The Coastal Lounge",
    address: "National Highway, Baganga, Davao Oriental",
    hours: "Open Daily · 10:00 AM – 11:00 PM",
    features: [
      "Scenic Coastal Deck",
      "Live Acoustic Nights",
      "Sunset Cocktail Hour",
      "Ranked #1 Restaurant in Baganga (Restaurant Guru)",
    ],
    phone: "0965 657 8320",
    email: "zorboxcafeandrestobar2018@gmail.com",
    facebookUrl: "https://www.facebook.com/Zorboxbaganga",
  },
];

export default function BranchSection() {
  const [activeTab, setActiveTab] = useState(0);
  const branch = branches[activeTab];

  return (
    <section id="branches" className="bg-warm-bg py-24 px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center">
          <p className="font-script text-2xl text-terracotta">Visit Us</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-espresso mt-2">
            Our Branches
          </h2>
          <p className="text-espresso/60 mt-4 max-w-[50ch] mx-auto">
            Two unique locations, one unforgettable experience. Choose your
            Zorbox.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-3 mt-12">
          {branches.map((b, index) => (
            <button
              key={b.id}
              onClick={() => setActiveTab(index)}
              className={
                index === activeTab
                  ? "bg-terracotta text-white px-8 py-3 rounded-full font-bold text-sm tracking-wider cursor-pointer"
                  : "bg-espresso/5 text-espresso/60 px-8 py-3 rounded-full font-bold text-sm tracking-wider hover:bg-espresso/10 transition-colors cursor-pointer"
              }
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Branch Content Card */}
        <div className="mt-10 bg-card rounded-2xl overflow-hidden shadow-xl shadow-espresso/5">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image */}
            <div className="relative h-72 md:h-96 lg:h-auto lg:min-h-[480px] lg:col-span-7">
              <Image
                src={branch.image}
                alt={branch.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>

            {/* Info */}
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-espresso">
                {branch.name}
              </h3>

              <p className="text-espresso/50 text-sm mt-2 flex items-center gap-2">
                <span className="text-terracotta">●</span>
                {branch.address}
              </p>

              <p className="text-espresso/70 text-sm mt-1 font-medium">
                {branch.hours}
              </p>

              <ul className="mt-6 space-y-3">
                {branch.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-espresso/70 text-sm flex items-center gap-3"
                  >
                    <span className="text-terracotta">✦</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-1">
                <p className="text-espresso/50 text-sm">
                  Call: {branch.phone}
                </p>
                <p className="text-espresso/50 text-sm">
                  Email: {branch.email}
                </p>
              </div>

              <div className="mt-8 flex justify-center w-full">
                <a
                  href={branch.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-terracotta text-white px-8 py-3 rounded-lg font-bold text-sm tracking-wider hover:bg-terracotta/90 transition-colors shadow-lg shadow-terracotta/20"
                >
                  Contact us on FB
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
