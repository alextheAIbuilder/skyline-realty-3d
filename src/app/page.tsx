"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function Home() {
  return (
    <main className="bg-[#0c1a2e] text-white">
      <Navbar />
      <section className="relative h-screen">
        <Hero3D />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10">
          <p className="text-sky-400 text-sm tracking-[0.3em] uppercase mb-4">Premium Real Estate</p>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight">
            Elevate Your<br /><span className="text-sky-400">Living</span>
          </h1>
          <p className="mt-6 text-gray-400 max-w-lg text-lg">
            Discover extraordinary properties in the world&apos;s most sought-after locations.
          </p>
          <button className="pointer-events-auto mt-8 px-8 py-3 bg-sky-500 text-white font-semibold rounded-lg hover:bg-sky-600 transition-colors">
            Browse Properties
          </button>
        </div>
      </section>

      <section id="properties" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl text-center font-bold mb-16">Featured <span className="text-sky-400">Properties</span></h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Manhattan Penthouse", loc: "Upper East Side, NYC", price: "$4.2M", beds: "3 Bed · 3 Bath" },
            { title: "Oceanfront Villa", loc: "Miami Beach, FL", price: "$6.8M", beds: "5 Bed · 4 Bath" },
            { title: "Modern Loft", loc: "Downtown LA, CA", price: "$2.1M", beds: "2 Bed · 2 Bath" },
          ].map((p) => (
            <div key={p.title} className="bg-[#0a1628] border border-sky-500/15 rounded-xl overflow-hidden hover:border-sky-500/40 transition-colors">
              <div className="h-48 bg-gradient-to-br from-sky-900/40 to-sky-600/20 flex items-center justify-center">
                <span className="text-4xl">🏙️</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold mb-1">{p.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{p.loc} · {p.beds}</p>
                <p className="text-sky-400 font-bold text-xl">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="py-24 px-6 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl text-center font-bold mb-16">Our <span className="text-sky-400">Services</span></h2>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Buyer Representation", desc: "Expert guidance through every step of the purchasing process." },
              { title: "Property Valuation", desc: "Accurate market analysis and pricing strategy for sellers." },
              { title: "Investment Advisory", desc: "Identify high-yield opportunities in emerging markets." },
            ].map((s) => (
              <div key={s.title} className="text-center">
                <h3 className="font-display text-xl font-bold text-sky-400 mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Find Your <span className="text-sky-400">Dream Home</span></h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">Schedule a private showing with one of our expert agents.</p>
        <button className="px-10 py-4 bg-sky-500 text-white font-semibold rounded-lg text-lg hover:bg-sky-600 transition-colors">
          Contact Us
        </button>
      </section>

      <Footer />
    </main>
  );
}
