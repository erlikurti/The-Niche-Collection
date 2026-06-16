import { Sparkles, MapPin, Home, BadgeDollarSign } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const promises = [
  {
    icon: Sparkles,
    title: "Bespoke Service",
    desc: "Personalised attention to detail from arrival to departure.",
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    desc: "Central locations with easy access to top attractions.",
  },
  {
    icon: Home,
    title: "Heritage Character",
    desc: "Historic buildings thoughtfully transformed for modern luxury.",
  },
  {
    icon: BadgeDollarSign,
    title: "Best Rate Guarantee",
    desc: "Book direct for exclusive rates and special offers.",
  },
];

const Promise = () => {
  const ref = useReveal();

  return (
    <section ref={ref as any} id="about" className="bg-background py-24 md:py-32">
      <div className="container">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="reveal text-gold tracking-luxe text-xs uppercase mb-6">
            The Niche Collection
          </p>

          <h2 className="reveal font-serif text-4xl md:text-6xl">
            Exceptional at Every Turn
          </h2>

          <div className="gold-divider reveal" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">

          {promises.map((p) => {
            const Icon = p.icon;

            return (
              <div key={p.title} className="reveal text-center group">

                {/* Icon box (FIXED - no yellow fill bug) */}
                <div className="w-16 h-16 mx-auto mb-6 border border-gold/70 flex items-center justify-center bg-transparent group-hover:bg-gold/10 transition-all duration-300">

                  <Icon
                    className="w-6 h-6 text-gold"
                    strokeWidth={1.5}
                  />

                </div>

                {/* Title */}
                <h3 className="font-serif text-xl md:text-2xl mb-3">
                  {p.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-[220px] mx-auto">
                  {p.desc}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default Promise;