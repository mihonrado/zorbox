"use client";

import { useState } from "react";

const tabs = ["Walk-In", "Reserve a Table", "Catering Inquiry"] as const;
type Tab = (typeof tabs)[number];

export default function ReservationSection() {
  const [activeTab, setActiveTab] = useState<Tab>("Walk-In");

  return (
    <section id="reserve" className="bg-card py-24 px-8 lg:px-20">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <p className="font-script text-2xl text-terracotta text-center">
          How Can We Help?
        </p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-espresso text-center mt-2">
          Book Our Services
        </h2>
        <p className="text-espresso/60 text-center mt-3 text-sm max-w-md mx-auto">
          Whether you&apos;re walking in, reserving a table, or planning a
          catered event — we&apos;ve got you covered.
        </p>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-2 mt-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                activeTab === tab
                  ? "bg-terracotta text-white px-6 py-3 rounded-full font-bold text-xs tracking-wider transition-all cursor-pointer shadow-lg shadow-terracotta/20"
                  : "bg-espresso/5 text-espresso/60 px-6 py-3 rounded-full font-bold text-xs tracking-wider hover:bg-espresso/10 transition-all cursor-pointer"
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-10">
          {activeTab === "Walk-In" && <WalkInTab />}
          {activeTab === "Reserve a Table" && <ReserveTab />}
          {activeTab === "Catering Inquiry" && <CateringTab />}
        </div>
      </div>
    </section>
  );
}

/* ─── Walk-In Tab ─── */
function WalkInTab() {
  return (
    <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg shadow-espresso/5 border border-espresso/5">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-terracotta/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-terracotta"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-espresso">
          No Reservation Needed!
        </h3>
        <p className="text-espresso/60 text-sm mt-2 max-w-md mx-auto">
          Just walk in and enjoy. We welcome everyone — solo diners, couples,
          families, and groups of friends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cateel Branch */}
        <div className="bg-warm-bg rounded-xl p-6 border border-espresso/5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-terracotta rounded-full" />
            <h4 className="font-bold text-espresso text-sm tracking-wider uppercase">
              Cateel Branch
            </h4>
          </div>
          <p className="text-espresso/60 text-sm leading-relaxed">
            Purok 5, Poblacion
            <br />
            Cateel, Davao Oriental
          </p>
          <div className="mt-4 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-terracotta flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-espresso/80 text-sm font-medium">
              8:00 AM – 10:00 PM Daily
            </p>
          </div>
        </div>

        {/* Baganga Branch */}
        <div className="bg-warm-bg rounded-xl p-6 border border-espresso/5">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 bg-amber rounded-full" />
            <h4 className="font-bold text-espresso text-sm tracking-wider uppercase">
              Baganga Branch
            </h4>
          </div>
          <p className="text-espresso/60 text-sm leading-relaxed">
            National Highway
            <br />
            Baganga, Davao Oriental
          </p>
          <div className="mt-4 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-amber flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-espresso/80 text-sm font-medium">
              10:00 AM – 11:00 PM Daily
            </p>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <svg
              className="w-4 h-4 text-amber flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
              />
            </svg>
            <p className="text-amber text-xs font-bold">
              #1 Restaurant in Baganga
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <a
          href="#menu"
          className="inline-block bg-terracotta text-white px-8 py-3 rounded-lg font-bold text-sm tracking-wider hover:bg-terracotta/90 transition-colors shadow-lg shadow-terracotta/20"
        >
          View Our Menu
        </a>
      </div>
    </div>
  );
}

/* ─── Reserve a Table Tab ─── */
function ReserveTab() {
  return (
    <div className="bg-white rounded-2xl p-12 md:p-20 shadow-lg shadow-espresso/5 border border-espresso/5 text-center flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-20 h-20 bg-amber/10 rounded-full flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <h3 className="text-3xl font-bold text-espresso mb-4">
        Reservations Coming Soon!
      </h3>
      <p className="text-espresso/60 text-base max-w-md">
        We are currently building our online reservation system to serve you better. 
        In the meantime, please feel free to walk in or contact our branches directly via Facebook or phone to reserve a table.
      </p>
    </div>
  );
}

/* ─── Catering Inquiry Tab ─── */
function CateringTab() {
  return (
    <div className="bg-white rounded-2xl p-12 md:p-20 shadow-lg shadow-espresso/5 border border-espresso/5 text-center flex flex-col items-center justify-center min-h-[400px]">
      <div className="w-20 h-20 bg-terracotta/10 rounded-full flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      </div>
      <h3 className="text-3xl font-bold text-espresso mb-4">
        Catering Inquiries Coming Soon!
      </h3>
      <p className="text-espresso/60 text-base max-w-md">
        We're upgrading our catering services! Our online event inquiry form will be available shortly. 
        For immediate catering requests, please reach out to our Facebook pages and our team will be happy to assist you.
      </p>
    </div>
  );
}
