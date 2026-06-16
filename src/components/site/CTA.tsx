import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import cta from "@/assets/NB1.jpg";

const CTA = () => {
  return (
    <section
      className="relative min-h-[640px] flex items-center justify-center text-center text-white bg-fixed bg-cover bg-center"
      style={{ backgroundImage: `url(${cta})` }}
    >
      <div className="absolute inset-0" style={{ background: "var(--gradient-overlay)" }} />
      <div className="relative z-10 container py-32">
        <p className="text-gold tracking-luxe text-xs uppercase mb-6">Book Direct & Save</p>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] mb-2">Your Perfect Stay</h2>
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] italic">Awaits</h2>
        <div className="gold-divider" />
        <p className="text-white/85 max-w-2xl mx-auto mt-8 mb-12 font-light leading-relaxed">
          Book directly with The Niche Collection for exclusive rates, complimentary upgrades,
          and special packages unavailable elsewhere.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="gold" size="xl" asChild>
  <Link to="/reserve">
    Book Now
  </Link>
</Button>
          <Button variant="lightOutline" size="xl" asChild>
            <a href="#hotels">View All Properties</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
