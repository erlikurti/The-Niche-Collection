import { Link } from "react-router-dom";
import { BedDouble, DoorOpen, Leaf, MapPin, Sparkles, Users, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRoomsByProperty } from "@/data/rooms";
import villaImg from "@/assets/J&G.jpg";

const rooms = getRoomsByProperty("villa-niche");

const highlights = [
  { icon: DoorOpen, label: "6 rooms total" },
  { icon: BedDouble, label: "4 double rooms" },
  { icon: Users, label: "2 suites for 3 guests" },
  { icon: Wifi, label: "Premium WiFi" },
];

const VillaNicheByBratheim = () => {
  return (
    <main className="min-h-screen bg-[#11100d] text-white">
      <Link to="/" className="fixed top-6 left-6 z-50 text-white text-xs tracking-[0.28em] uppercase">
        The Niche Collection
      </Link>

      <section className="relative min-h-[90vh] overflow-hidden">
        <img src={villaImg} alt="Villa Niche by Bratheim" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 min-h-[90vh] container flex flex-col justify-end pb-16 pt-36">
          <p className="uppercase tracking-[0.4em] text-xs mb-6 text-[#d4af37]">Private Luxury Villa</p>
          <h1
            className="max-w-5xl mb-5"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3.6rem,8vw,8.5rem)", lineHeight: 0.9, fontWeight: 300 }}
          >
            Villa Niche
          </h1>
          <p className="uppercase tracking-[0.28em] text-sm text-white/80 mb-8">by Bratheim</p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-white/85 uppercase tracking-[0.2em] text-xs mb-10">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" /> Tirana, Albania</span>
            <span>6 rooms</span>
            <span>Private retreat</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-[#d4af37] hover:bg-white hover:text-black text-black px-8 py-6 uppercase tracking-[0.22em]" asChild>
              <Link to="/reserve?property=villa-niche">Book The Villa</Link>
            </Button>
            <Button variant="lightOutline" className="px-8 py-6 uppercase tracking-[0.22em]" asChild>
              <a href="#rooms">View Rooms</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="container grid lg:grid-cols-[0.95fr_1.05fr] gap-12 py-20 md:py-28">
        <div>
          <p className="text-[#d4af37] tracking-luxe text-xs uppercase mb-5">Quiet, Private, Considered</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-8">A villa stay with boutique hotel care.</h2>
          <p className="text-white/70 text-lg leading-relaxed">
            Villa Niche by Bratheim is designed for guests who want more privacy than a classic hotel
            stay while keeping the polish of The Niche Collection. The room mix is simple and flexible:
            four double rooms and two suites, with each suite holding three guests.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {highlights.map(({ icon: Icon, label }) => (
            <div key={label} className="border border-white/10 bg-white/[0.045] p-6 shadow-elegant">
              <Icon className="h-7 w-7 text-[#d4af37] mb-6" />
              <p className="tracking-[0.18em] uppercase text-xs text-white/85">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="rooms" className="bg-background text-charcoal py-20 md:py-28">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-gold tracking-luxe text-xs uppercase mb-5">Room Mix</p>
              <h2 className="font-serif text-4xl md:text-6xl">Two Room Types, Six Rooms</h2>
            </div>
            <p className="text-muted-foreground max-w-xl">
              Choose between four calm double rooms and two suites with room for three guests each.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {rooms.map((room) => (
              <Link
                key={room.slug}
                to={`/villa-niche/rooms/${room.slug}`}
                className="luxury-panel p-6 transition-transform duration-300 hover:-translate-y-1 block"
              >
                <div className="flex items-start justify-between gap-4 mb-8">
                  <span className="font-serif text-5xl text-gold">{room.slug === "double-room" ? "04" : "02"}</span>
                  <Leaf className="h-5 w-5 text-gold" />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl mb-5 font-light">{room.name}</h3>
                <div className="grid gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-3"><Users className="h-4 w-4 text-gold" /> {room.capacity}</span>
                  <span className="inline-flex items-center gap-3"><Sparkles className="h-4 w-4 text-gold" /> {room.highlight}</span>
                </div>
                <p className="fine-link mt-8">View Room</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28 text-center">
        <p className="text-[#d4af37] tracking-luxe text-xs uppercase mb-5">Book Direct</p>
        <h2 className="font-serif text-4xl md:text-6xl mb-8">Settle Into The Villa.</h2>
        <p className="text-white/70 max-w-2xl mx-auto mb-10">
          Check availability directly and plan a quieter stay with The Niche Collection.
        </p>
        <Button variant="gold" size="xl" asChild>
          <Link to="/reserve?property=villa-niche">Check Availability</Link>
        </Button>
      </section>
    </main>
  );
};

export default VillaNicheByBratheim;
