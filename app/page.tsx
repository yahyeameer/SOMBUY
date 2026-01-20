import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { CategoryBento } from "@/components/sections/category-bento"
import { FeaturedProducts } from "@/components/sections/featured-products"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main>
        {/* Animated Background layer */}
        <div className="fixed inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500 rounded-full blur-[150px] animate-pulse delay-1000" />
        </div>

        <Hero />

        <CategoryBento />

        <FeaturedProducts />

        {/* How it Works Section */}
        <section className="py-24 bg-zinc-950 border-t border-white/5" id="how-it-works">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">How SOMBUY Works</h2>
              <p className="text-white/40 text-lg">We bridge the gap between global giants and your doorstep in Somalia.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              {[
                { step: "01", title: "Find your Item", desc: "Browse items on Shein, Alibaba, or Temu and copy the link (or browse our curated catalog)." },
                { step: "02", title: "Place Order", desc: "Pay securely via EVC Plus or e-Dahab. We confirm and buy the item for you immediately." },
                { step: "03", title: "Receive Locally", desc: "We handle international shipping, customs, and local delivery to your city." }
              ].map((item, idx) => (
                <div key={idx} className="relative p-8 rounded-3xl bg-zinc-900 border border-white/5 group hover:border-yellow-400/30 transition-all">
                  <span className="text-4xl font-black text-yellow-400/20 group-hover:text-yellow-400/40 transition-colors mb-4 block">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
