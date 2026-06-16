import { Link, useParams } from "react-router-dom";
import { ArrowRight, BedDouble, Check, ChevronLeft, Maximize2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRoomBySlug } from "@/data/rooms";

const RoomDetail = () => {
  const { propertyId, roomSlug } = useParams();
  const room = getRoomBySlug(propertyId, roomSlug);

  if (!room) {
    return (
      <main className="min-h-screen bg-background text-charcoal flex items-center justify-center px-6 text-center">
        <div>
          <p className="eyebrow mb-4">Room Not Found</p>
          <h1 className="font-serif text-5xl mb-6 font-light">This room is not available.</h1>
          <Button variant="gold" asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-charcoal">
      <section className="relative min-h-[88vh] overflow-hidden">
        <img src={room.gallery[0]} alt={room.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/62" />

        <div className="relative z-10 container min-h-[88vh] flex flex-col justify-end pb-16 pt-32 text-white">
          <Link
            to={`${room.propertyPath}#rooms`}
            className="absolute top-8 left-8 inline-flex items-center gap-3 text-white/80 hover:text-gold transition-colors text-xs tracking-luxe uppercase"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Rooms
          </Link>

          <p className="eyebrow mb-6">{room.propertyName}</p>
          <h1 className="font-serif text-6xl md:text-8xl leading-[0.9] font-light max-w-5xl mb-8">
            {room.name}
          </h1>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-white/82 uppercase tracking-[0.18em] text-xs mb-10">
            <span className="inline-flex items-center gap-2"><Users className="h-4 w-4" /> {room.capacity}</span>
            <span className="inline-flex items-center gap-2"><Maximize2 className="h-4 w-4" /> {room.highlight}</span>
            <span className="inline-flex items-center gap-2"><BedDouble className="h-4 w-4" /> {room.type}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="gold" size="xl" asChild>
              <Link to={`/reserve?property=${room.propertyId}&room=${room.slug}`}>
                Check Availability
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="lightOutline" size="xl" asChild>
              <a href="#details">Room Details</a>
            </Button>
          </div>
        </div>
      </section>

      <section id="details" className="container py-20 md:py-28">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
          <div>
            <p className="eyebrow mb-5">Room Character</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight font-light mb-8">
              {room.intro}
            </h2>
          </div>

          <div className="text-muted-foreground text-lg leading-relaxed">
            <p>{room.description}</p>
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              <div className="luxury-panel p-5">
                <p className="text-gold tracking-luxe text-[10px] uppercase mb-2">Capacity</p>
                <p className="font-serif text-3xl text-charcoal">{room.capacity}</p>
              </div>
              <div className="luxury-panel p-5">
                <p className="text-gold tracking-luxe text-[10px] uppercase mb-2">Type</p>
                <p className="font-serif text-3xl text-charcoal">{room.type}</p>
              </div>
              <div className="luxury-panel p-5">
                <p className="text-gold tracking-luxe text-[10px] uppercase mb-2">Feature</p>
                <p className="font-serif text-3xl text-charcoal">{room.highlight}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e9dfcf] py-20 md:py-28">
        <div className="container">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={room.gallery[0]} alt={`${room.name} main view`} className="h-full w-full object-cover" />
            </div>
            <div className="grid gap-6">
              {room.gallery.slice(1).map((image, index) => (
                <div key={index} className="aspect-[16/10] overflow-hidden">
                  <img src={image} alt={`${room.name} detail ${index + 1}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container py-20 md:py-28">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <p className="eyebrow mb-5">Facilities</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight font-light">
              Everything essential, quietly handled.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {room.facilities.map((facility) => (
              <div key={facility} className="luxury-panel p-5 flex items-center gap-4">
                <span className="h-8 w-8 border border-gold/40 text-gold inline-flex items-center justify-center">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm text-muted-foreground">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-white py-20 md:py-28">
        <div className="container text-center">
          <p className="text-gold tracking-luxe text-xs uppercase mb-5">Availability</p>
          <h2 className="font-serif text-4xl md:text-6xl font-light mb-8">Check this room for your dates.</h2>
          <p className="text-white/65 max-w-2xl mx-auto mb-10">
            Continue to the reservation page with this room already selected as your preference.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to={`/reserve?property=${room.propertyId}&room=${room.slug}`}>
              Check Availability
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default RoomDetail;
