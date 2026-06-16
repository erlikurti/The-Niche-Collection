import { useReveal } from "@/hooks/use-reveal";

const stats = [
  { num: "3", label: "Curated Properties", color: "text-gold" },
  { num: "2", label: "Boutique Hotels", color: "text-gold" },
  { num: "13", label: "Rooms & Suites", color: "text-gold" },
  { num: "1", label: "Private Standard", labelcolor: "text-gold" },
];

const Intro = () => {
  const ref = useReveal();

  return (
    <section ref={ref as any} id="intro" className="bg-background">
      <div className="container py-24 md:py-32">
        <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-20 items-start">
          <div>
            <p className="reveal eyebrow mb-6">The Niche Collection</p>
            <h2 className="reveal font-serif text-5xl md:text-7xl leading-[0.95] font-light">
              Intimate stays, selected with restraint.
            </h2>
          </div>

          <div className="reveal border-l border-gold/35 pl-8 md:pl-12">
            <p className="text-muted-foreground leading-relaxed text-lg font-light">
              The Niche Collection is a small, intentional portfolio in Tirana: Niche Boutique Hotel,
              Villa Niche by Bratheim and J&G Unique Traditional House. Each place is chosen for
              atmosphere, character and the kind of hospitality that feels personal because it is.
            </p>
            <p className="mt-8 text-sm leading-relaxed text-foreground/72">
              The feeling is polished, but never loud: thoughtful rooms, calm service, useful details
              and a direct relationship with the people behind every stay.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-charcoal">
        <div className="container py-16 md:py-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-serif text-5xl md:text-6xl text-gold mb-3 font-light">{s.num}</div>
              <div className="text-white/64 tracking-luxe text-[10px] uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Intro;
