import { ArrowRight, BedDouble, DoorOpen, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useReveal } from "@/hooks/use-reveal";
import boutiqueImg from "@/assets/NB1.jpg";
import villaImg from "@/assets/J&G.jpg";

const hotels = [
  {
    name: "Niche Boutique Hotel",
    location: "Flagship Property",
    detail: "7 rooms / suites up to 5 guests",
    icon: BedDouble,
    path: "/niche-boutique-hotel",
    img: boutiqueImg,
    desc: "A refined city boutique hotel with garden-view rooms, private balconies, a generous suite and an apartment terrace.",
  },
  {
    name: "Villa Niche by Bratheim",
    location: "Private Villa Retreat",
    detail: "4 double rooms / 2 suites",
    icon: DoorOpen,
    path: "/villa-niche",
    img: villaImg,
    desc: "A quieter villa stay with the privacy of a residence and the attentiveness of a boutique hotel.",
  },
  {
    name: "J&G Unique Traditional House",
    location: "Hosted by Niche",
    detail: "Traditional house / private garden",
    icon: Users,
    path: "/unique-traditional-house",
    img: villaImg,
    desc: "A restored traditional house with character, comfort and an easy sense of place in Tirana.",
  },
];

const HotelGrid = () => {
  const ref = useReveal();

  return (
    <section ref={ref as any} id="hotels" className="bg-background py-24 md:py-32">
      <div className="container">
        <div className="mb-16 grid lg:grid-cols-[0.75fr_1fr] gap-10 items-end">
          <div>
            <p className="reveal eyebrow mb-6">The Properties</p>
            <h2 className="reveal font-serif text-5xl md:text-7xl leading-[0.95] font-light">
              Three places, one quiet signature.
            </h2>
          </div>
          <p className="reveal text-muted-foreground leading-relaxed max-w-2xl">
            Every property keeps its own character, but the standard stays consistent:
            atmosphere, discretion, comfort and direct hosting.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {hotels.map((h, index) => {
            const Icon = h.icon;

            return (
              <article
                key={h.name}
                className="reveal group luxury-panel overflow-hidden flex flex-col"
              >
                <Link to={h.path} className="block overflow-hidden aspect-[3/4]">
                  <img
                    src={h.img}
                    alt={h.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </Link>
                <div className="p-7 md:p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <p className="text-gold tracking-luxe text-[10px] uppercase">0{index + 1}</p>
                    <Icon className="h-5 w-5 text-gold" />
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl leading-none mb-4 font-light">{h.name}</h3>
                  <p className="text-gold tracking-luxe text-[10px] uppercase mb-3">{h.location}</p>
                  <p className="text-foreground/55 text-xs tracking-[0.16em] uppercase mb-6">{h.detail}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed font-light flex-1">{h.desc}</p>

                  <Link to={h.path} className="mt-8 inline-flex items-center gap-2 fine-link group/link">
                    Explore Property
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HotelGrid;
