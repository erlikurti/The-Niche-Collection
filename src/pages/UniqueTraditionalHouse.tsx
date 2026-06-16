import { Button } from "@/components/ui/button";
import { Flame, Home, Utensils, BedDouble } from "lucide-react";
import { Link } from "react-router-dom";
import houseImg from "@/assets/J&G.jpg";

const UniqueTraditionalHouse = () => {
  return (
    <main className="min-h-screen bg-[#f5f1ea] text-black">
      <Link to="/" className="fixed top-6 left-6 z-50 text-white text-xs tracking-[0.28em] uppercase">
        The Niche Collection
      </Link>

      <section className="relative h-[85vh] overflow-hidden">
        <img
          src={houseImg}
          alt="Traditional House"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-white">
          <p className="uppercase tracking-[0.4em] text-sm mb-6 text-[#d4af37]">
            Authentic Albanian Experience
          </p>

          <h1
            className="mb-8"
            style={{
              fontFamily: "Vogue, serif",
              fontSize: "clamp(4rem,8vw,8rem)",
              lineHeight: 1,
            }}
          >
            Unique Traditional House
          </h1>

          <Button className="bg-white text-black hover:bg-[#d4af37] hover:text-white px-10 py-6 uppercase tracking-[0.3em]" asChild>
            <Link to="/reserve?property=unique-traditional-house">Reserve Now</Link>
          </Button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif mb-8">
            Tradition Meets Modern Comfort
          </h2>

          <p className="text-lg text-black/70 leading-relaxed max-w-3xl mx-auto">
            A charming traditional Albanian house thoughtfully transformed into a
            refined stay experience while preserving its authentic character and
            heritage atmosphere.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="bg-white p-10 shadow-xl text-center">
            <Flame className="w-10 h-10 mx-auto mb-6 text-[#d4af37]" />
            <h3 className="font-serif text-2xl mb-4">Fireplace</h3>
            <p className="text-black/60 text-sm leading-relaxed">
              Cozy evenings in a warm traditional atmosphere.
            </p>
          </div>

          <div className="bg-white p-10 shadow-xl text-center">
            <Home className="w-10 h-10 mx-auto mb-6 text-[#d4af37]" />
            <h3 className="font-serif text-2xl mb-4">Authentic Design</h3>
            <p className="text-black/60 text-sm leading-relaxed">
              Elegant architecture preserving Albanian heritage.
            </p>
          </div>

          <div className="bg-white p-10 shadow-xl text-center">
            <Utensils className="w-10 h-10 mx-auto mb-6 text-[#d4af37]" />
            <h3 className="font-serif text-2xl mb-4">Breakfast</h3>
            <p className="text-black/60 text-sm leading-relaxed">
              Fresh local breakfast served daily.
            </p>
          </div>

          <div className="bg-white p-10 shadow-xl text-center">
            <BedDouble className="w-10 h-10 mx-auto mb-6 text-[#d4af37]" />
            <h3 className="font-serif text-2xl mb-4">Luxury Rooms</h3>
            <p className="text-black/60 text-sm leading-relaxed">
              Premium comfort blended with timeless charm.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default UniqueTraditionalHouse;
