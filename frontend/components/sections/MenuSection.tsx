"use client";

import { useState } from "react";
import Image from "next/image";

/* ─── Menu Gallery Images (the full menu page photos) ─── */
const menuGalleryImages = [
  "/images/food menus/716131638_1293097143031525_7212489198129968351_n.jpg",
  "/images/food menus/716311129_1293097259698180_3262745814877036196_n.jpg",
  "/images/food menus/716987184_1293097966364776_7690569642036554566_n.jpg",
  "/images/food menus/717038755_1293097746364798_4862312866820027120_n.jpg",
  "/images/food menus/717140841_1293096769698229_3381658119137416897_n.jpg",
  "/images/food menus/717341093_1293097866364786_525958171234444803_n.jpg",
  "/images/food menus/717699851_1293097803031459_1816389046830908352_n.jpg",
  "/images/food menus/717974771_1293096656364907_1840419555150687137_n.jpg",
  "/images/food menus/717994767_1293096879698218_1012815987545008283_n.jpg",
  "/images/food menus/718177150_1293097586364814_572491587922589419_n.jpg",
  "/images/food menus/718308964_1293096459698260_6434124907409765549_n.jpg",
  "/images/food menus/718390849_1293098106364762_4659123841729289327_n.jpg",
  "/images/food menus/718744441_1293098036364769_3522135033496392553_n.jpg",
  "/images/food menus/718816493_1293097373031502_6245831580671193949_n.jpg",
  "/images/food menus/718936465_1293097206364852_4148422444862254687_n.jpg",
];

/* ─── Best Sellers Data ─── */
const bestSellers = [
  {
    image: "/images/637289897_1206830718324835_1632987216685388776_n.jpg",
    name: "Hot Latte",
    desc: "Rich espresso with steamed milk",
    price: "₱120",
  },
  {
    image: "/images/647427750_1218156257192281_8084055199145910880_n.jpg",
    name: "Nachos",
    desc: "Crispy chips loaded with cheese & toppings",
    price: "₱140",
  },
  {
    image: "/images/616814816_1182657007408873_2024185277419543271_n.jpg",
    name: "Zorbox Ube Cheese Pizza",
    desc: "Unique blend of sweet ube and savory cheese",
    price: "₱269",
  },
];

type TopTab = "bestSellers" | "gallery";

export default function MenuSection() {
  const [topTab, setTopTab] = useState<TopTab>("bestSellers");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [visibleGalleryCount, setVisibleGalleryCount] = useState(6);

  const displayedGalleryImages = menuGalleryImages.slice(0, visibleGalleryCount);
  const hasMoreGalleryImages = visibleGalleryCount < menuGalleryImages.length;

  return (
    <section id="menu" className="bg-espresso py-24 px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <p className="font-script text-2xl text-amber text-center">
          Taste the Difference
        </p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white text-center mt-2">
          Our Menu
        </h2>
        <div className="w-16 h-1 bg-amber rounded-full mx-auto mt-6" />

        {/* Top-Level Tabs: Best Sellers vs Menu Gallery */}
        <div className="mt-12 flex justify-center gap-3">
          <button
            onClick={() => setTopTab("bestSellers")}
            className={`px-8 py-3 rounded-full font-bold text-sm tracking-wider transition-colors cursor-pointer ${
              topTab === "bestSellers"
                ? "bg-amber text-espresso"
                : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
            }`}
          >
            Best Sellers
          </button>
          <button
            onClick={() => setTopTab("gallery")}
            className={`px-8 py-3 rounded-full font-bold text-sm tracking-wider transition-colors cursor-pointer ${
              topTab === "gallery"
                ? "bg-amber text-espresso"
                : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
            }`}
          >
            Menu Gallery
          </button>
        </div>

        {/* ─── Tab Content ─── */}
        {topTab === "bestSellers" ? (
          /* ─── Best Sellers Grid ─── */
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {bestSellers.map((item) => (
              <div
                key={item.name}
                className="relative aspect-3/4 rounded-xl overflow-hidden group border border-white/10"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white font-bold text-xl">{item.name}</p>
                  <p className="text-white/70 text-sm mt-2">{item.desc}</p>
                  <p className="text-amber font-bold text-lg mt-3">
                    {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* ─── Menu Gallery ─── */
          <div className="mt-12">
            <p className="text-white/50 text-sm text-center mb-8">
              Tap on any menu page to view it in full size
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {displayedGalleryImages.map((src, index) => (
                <button
                  key={src}
                  onClick={() => setLightboxIndex(index)}
                  className="relative aspect-3/4 rounded-xl overflow-hidden group cursor-pointer border-2 border-white/10 hover:border-amber/50 transition-colors"
                >
                  <Image
                    src={src}
                    alt={`Menu page ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  <div className="absolute bottom-2 right-2 bg-black/60 text-white/80 text-xs px-2 py-1 rounded-md font-bold">
                    {index + 1}/{menuGalleryImages.length}
                  </div>
                </button>
              ))}
            </div>

            {hasMoreGalleryImages ? (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setVisibleGalleryCount(menuGalleryImages.length)}
                  className="px-8 py-2.5 border border-amber text-amber rounded-full font-bold text-sm tracking-wider hover:bg-amber hover:text-espresso transition-colors cursor-pointer"
                >
                  See More
                </button>
              </div>
            ) : menuGalleryImages.length > 6 && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setVisibleGalleryCount(6)}
                  className="px-8 py-2.5 border border-white/30 text-white/70 rounded-full font-bold text-sm tracking-wider hover:border-white hover:text-white transition-colors cursor-pointer"
                >
                  See Less
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ─── Lightbox Modal ─── */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-100 bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white z-110 cursor-pointer"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev !== null && prev > 0 ? prev - 1 : menuGalleryImages.length - 1
              );
            }}
            className="absolute left-4 md:left-8 text-white/60 hover:text-white z-110 cursor-pointer"
          >
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-2xl aspect-3/4 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={menuGalleryImages[lightboxIndex]}
              alt={`Menu page ${lightboxIndex + 1}`}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev !== null && prev < menuGalleryImages.length - 1 ? prev + 1 : 0
              );
            }}
            className="absolute right-4 md:right-8 text-white/60 hover:text-white z-110 cursor-pointer"
          >
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm font-bold tracking-wider">
            {lightboxIndex + 1} / {menuGalleryImages.length}
          </div>
        </div>
      )}
    </section>
  );
}
