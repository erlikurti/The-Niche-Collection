import { Star } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const reviews = [
  {
    quote: "Niche Boutique Hotel set a new bar for us. Every detail felt considered — the rooms, the lighting, the welcome. We've already booked our return.",
    name: "Sarah M.",
    where: "Niche Boutique Hotel",
    initial: "S",
  },
  {
    quote: "Villa Niche by Bratheim was a complete escape. Architectural, calm, and impossibly private. The kind of place you don't want to tell anyone about.",
    name: "James & Clara T.",
    where: "Villa Niche, by Bratheim",
    initial: "J",
  },
  {
    quote: "J&G is unlike anywhere we've stayed. A truly traditional house with so much character — and the team at Niche made hosting feel completely effortless.",
    name: "Amanda R.",
    where: "J&G Traditional House",
    initial: "A",
  },
];

const Testimonials = () => {
  const ref = useReveal();
  return (
    <section ref={ref as any} className="bg-charcoal text-white py-24 md:py-32">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="reveal text-gold tracking-luxe text-xs uppercase mb-6">Guest Stories</p>
          <h2 className="reveal font-serif text-4xl md:text-6xl">What Our Guests Say</h2>
          <div className="gold-divider reveal" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div key={r.name} className="reveal border border-white/10 p-10 bg-white/[0.02]">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-serif italic text-white/80 leading-relaxed mb-8 text-[15px]">
                "{r.quote}"
              </p>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-gold font-serif">
                  {r.initial}
                </span>
                <div>
                  <div className="text-sm">{r.name}</div>
                  <div className="text-gold text-[10px] tracking-luxe uppercase mt-1">{r.where}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
