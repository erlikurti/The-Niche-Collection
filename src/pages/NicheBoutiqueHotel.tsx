import { Link } from "react-router-dom";
import { BedDouble, Car, Coffee, MapPin, Maximize2, Star, Users, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRoomsByProperty } from "@/data/rooms";
import hotelImg from "@/assets/NB1.jpg";

const rooms = getRoomsByProperty("niche-boutique-hotel");

const amenities = [
  { icon: Wifi, label: "Premium WiFi" },
  { icon: Coffee, label: "Breakfast" },
  { icon: Car, label: "Easy Arrival" },
  { icon: Star, label: "Boutique Service" },
];

const NicheBoutiqueHotel = () => {
  return (
    <main className="min-h-screen bg-background text-charcoal">
      <Link to="/" className="fixed top-6 left-6 z-50 text-white text-xs tracking-[0.28em] uppercase">
        The Niche Collection
      </Link>

      <section className="relative min-h-[88vh] overflow-hidden">
        <img src={hotelImg} alt="Niche Boutique Hotel" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 min-h-[88vh] container flex flex-col justify-end pb-16 pt-36 text-white">
          <p className="uppercase tracking-[0.4em] text-xs mb-6 text-gold">The Niche Collection</p>
          <h1
            className="max-w-5xl mb-8"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(3.6rem,8vw,8.5rem)", lineHeight: 0.9, fontWeight: 300 }}
          >
            Niche Boutique Hotel
          </h1>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-white/85 uppercase tracking-[0.2em] text-xs mb-10">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" /> Tirana, Albania</span>
            <span>7 rooms and suites</span>
            <span>Up to 5 guests</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-white text-black hover:bg-[#b8860b] hover:text-white px-8 py-6 uppercase tracking-[0.22em]" asChild>
              <Link to="/reserve?property=niche-boutique-hotel">Reserve Your Stay</Link>
            </Button>
            <Button variant="lightOutline" className="px-8 py-6 uppercase tracking-[0.22em]" asChild>
              <a href="#rooms">View Rooms</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="container grid lg:grid-cols-[1.1fr_0.9fr] gap-12 py-20 md:py-28">
        <div>
          <p className="text-gold tracking-luxe text-xs uppercase mb-5">Flagship Boutique Hotel</p>
          <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-8">Small in scale, rich in detail.</h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
            Niche Boutique Hotel is the flagship property of The Niche Collection: a refined city stay
            with garden-facing rooms, balcony options, a suite and a private apartment terrace. The
            experience is polished but intimate, built for guests who want comfort without the feeling
            of a large hotel.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {amenities.map(({ icon: Icon, label }) => (
            <div key={label} className="luxury-panel p-6">
              <Icon className="h-7 w-7 text-gold mb-6" />
              <p className="tracking-[0.18em] uppercase text-xs">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="rooms" className="bg-[#e9dfcf] py-20 md:py-28">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-gold tracking-luxe text-xs uppercase mb-5">Rooms</p>
              <h2 className="font-serif text-4xl md:text-6xl">Seven Ways To Stay</h2>
            </div>
            <p className="text-muted-foreground max-w-xl">
              From garden-view doubles to the terrace apartment, each room has a clear personality and an easy booking path.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {rooms.map((room) => (
              <Link
                key={room.slug}
                to={`/niche-boutique-hotel/rooms/${room.slug}`}
                className="luxury-panel p-6 transition-transform duration-300 hover:-translate-y-1 block"
              >
                <div className="flex items-start justify-between gap-4 mb-8">
                  <span className="font-serif text-5xl text-gold">{room.number}</span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground">{room.type}</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl leading-tight mb-5 font-light">{room.name}</h3>
                <div className="grid gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-3"><Users className="h-4 w-4 text-gold" /> {room.capacity}</span>
                  <span className="inline-flex items-center gap-3"><Maximize2 className="h-4 w-4 text-gold" /> {room.highlight}</span>
                  <span className="inline-flex items-center gap-3"><BedDouble className="h-4 w-4 text-gold" /> Boutique comfort</span>
                </div>
                <p className="fine-link mt-8">View Room</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28 text-center">
        <p className="text-gold tracking-luxe text-xs uppercase mb-5">Book Direct</p>
        <h2 className="font-serif text-4xl md:text-6xl mb-8">Ready for Tirana?</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
          Check availability directly with The Niche Collection and choose the room that fits your stay.
        </p>
        <Button variant="gold" size="xl" asChild>
          <Link to="/reserve?property=niche-boutique-hotel">Check Availability</Link>
        </Button>
      </section>
    </main>
  );
};

export default NicheBoutiqueHotel;
