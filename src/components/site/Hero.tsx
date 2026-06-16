import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import hero1 from "@/assets/NB1.jpg";
import hero2 from "@/assets/J&G.jpg";

const slides = [
  {
    img: hero1,
    title: "Hidden Elegance in the Heart of Tirana.",
    property: "Niche Boutique Hotel",
    location: "Tirana, Albania",
    path: "/niche-boutique-hotel",
  },
  {
    img: hero2,
    title: "Quiet Luxury, Personally Hosted",
    property: "Villa Niche by Bratheim",
    location: "Private Villa Retreat",
    path: "/villa-niche",
  },
  {
    img: hero2,
    title: "Character With A Sense Of Place",
    property: "J&G Unique Traditional House",
    location: "Hosted by Niche",
    path: "/unique-traditional-house",
  },
];

const Hero = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 7200);
    return () => clearInterval(t);
  }, []);

  const go = (d: number) => setI((p) => (p + d + slides.length) % slides.length);
  const active = slides[i];

  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden bg-charcoal">
      {slides.map((s, idx) => (
        <div
          key={s.property}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === i ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={s.img}
            alt={s.property}
            className={`w-full h-full object-cover ${idx === i ? "animate-ken-burns" : ""}`}
            loading={idx === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
        </div>
      ))}

      <div className="relative z-10 h-full container flex items-end pb-24 pt-36">
        <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-end w-full">
          <div className="max-w-4xl text-white">
            <h1
              key={active.title}
              className="max-w-4xl"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(3.75rem, 8vw, 8.4rem)",
                fontWeight: 300,
                lineHeight: 0.92,
              }}
            >
              {active.title}
            </h1>
            <p className="mt-8 max-w-2xl text-white/78 text-base md:text-lg leading-relaxed font-light">
              A small collection of intimate places to stay, shaped by atmosphere, privacy and the
              feeling of being personally looked after.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button variant="lightOutline" size="lg" asChild>
                <Link to={active.path}>Explore Property</Link>
              </Button>
              <Button variant="gold" size="lg" asChild>
                <Link to={`/reserve?property=${active.path.replace("/", "")}`}>Book Direct</Link>
              </Button>
            </div>
          </div>

          <aside className="hidden lg:block border border-white/18 bg-black/22 backdrop-blur-md p-7 text-white shadow-elegant">
            <p className="text-white/50 tracking-luxe text-[10px] uppercase mb-5">Now Viewing</p>
            <h2 className="font-serif text-3xl leading-tight mb-3">{active.property}</h2>
            <p className="text-gold tracking-luxe text-[10px] uppercase mb-8">{active.location}</p>
            <div className="grid grid-cols-3 border-t border-white/12 pt-6 text-center">
              <div>
                <div className="font-serif text-3xl text-gold">3</div>
                <div className="text-[9px] tracking-luxe uppercase text-white/50">Places</div>
              </div>
              <div>
                <div className="font-serif text-3xl text-gold">13</div>
                <div className="text-[9px] tracking-luxe uppercase text-white/50">Rooms</div>
              </div>
              <div>
                <div className="font-serif text-3xl text-gold">1</div>
                <div className="text-[9px] tracking-luxe uppercase text-white/50">Standard</div>
              </div>
            </div>
          </aside>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-5">
          <div className="flex gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-[2px] transition-all ${idx === i ? "w-12 bg-gold" : "w-8 bg-white/40"}`}
              />
            ))}
          </div>
          <a href="#intro" className="text-white/70 text-[10px] tracking-luxe uppercase flex flex-col items-center gap-2">
            Enter
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>

        <div className="absolute bottom-10 right-8 hidden md:flex items-center gap-6 text-white/72">
          <button
            onClick={() => go(-1)}
            className="fine-link text-white/70 hover:text-gold transition-colors"
            aria-label="Previous property"
          >
            Previous
          </button>
          <span className="h-px w-12 bg-white/24" />
          <button
            onClick={() => go(1)}
            className="fine-link text-white/70 hover:text-gold transition-colors"
            aria-label="Next property"
          >
            Next
          </button>
        </div>
      </div>

      <button
        onClick={() => go(-1)}
        className="absolute left-4 bottom-10 z-10 md:hidden fine-link text-white/70 hover:text-gold transition-colors"
        aria-label="Previous property"
      >
        Prev
      </button>
      <button
        onClick={() => go(1)}
        className="absolute right-4 bottom-10 z-10 md:hidden fine-link text-white/70 hover:text-gold transition-colors"
        aria-label="Next property"
      >
        Next
      </button>
    </section>
  );
};

export default Hero;
