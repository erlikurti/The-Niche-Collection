import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import feature from "@/assets/NB1.jpg";

const items = [
  "Three properties, individually conceived",
  "Direct booking - best rates, always",
  "Personal hosts, not front desks",
];

const Feature = () => {
  const ref = useReveal();

  return (
    <section ref={ref as any} id="five-star" className="bg-background">
      <div className="grid lg:grid-cols-2">
        <div className="reveal aspect-[4/5] lg:aspect-auto lg:min-h-[700px] overflow-hidden">
          <img src={feature} alt="The Niche Collection interior" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div className="flex items-center px-6 md:px-16 py-20 lg:py-0">
          <div className="max-w-xl">
            <p className="reveal text-gold tracking-luxe text-xs uppercase mb-6">The Niche Standard</p>
            <h2 className="reveal font-serif text-4xl md:text-6xl leading-[1.1] mb-2">
              Where Every Stay
            </h2>
            <h2 className="reveal font-serif text-4xl md:text-6xl leading-[1.1] italic">
              Feels Personal
            </h2>
            <div className="w-16 h-[1px] bg-gold my-8 reveal" />
            <p className="reveal text-muted-foreground font-light leading-relaxed mb-10">
              Across the Niche Boutique Hotel, Villa Niche by Bratheim and the J&G Unique Traditional
              House, guests find the same quiet attention to detail: considered interiors,
              hands-on hospitality and a small-by-design approach.
            </p>
            <ul className="space-y-4 mb-10">
              {items.map((it) => (
                <li key={it} className="reveal flex items-start gap-4">
                  <span className="flex-shrink-0 w-6 h-6 border border-gold flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-gold" />
                  </span>
                  <span className="text-foreground text-sm font-light">{it}</span>
                </li>
              ))}
            </ul>
            <Button variant="gold" size="lg" className="reveal" asChild>
              <a href="#hotels">View All Properties</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature;
