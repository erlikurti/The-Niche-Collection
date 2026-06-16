import { FormEvent, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  CreditCard,
  DoorOpen,
  Mail,
  Minus,
  Phone,
  Plus,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRoomsByProperty, roomDetails, type RoomDetail } from "@/data/rooms";
import heroImg from "@/assets/NB1.jpg";

const properties = [
  { id: "niche-boutique-hotel", name: "Niche Boutique Hotel" },
  { id: "villa-niche", name: "Villa Niche by Bratheim" },
  { id: "unique-traditional-house", name: "J&G Unique Traditional House" },
];

const extras = [
  { id: "airport-transfer", name: "Airport transfer", desc: "Private arrival arrangement.", price: "On request" },
  { id: "breakfast", name: "Breakfast", desc: "Fresh morning service.", price: "Included / available" },
  { id: "special-occasion", name: "Special occasion setup", desc: "Flowers, wine, or a personal touch.", price: "On request" },
];

const today = new Date().toISOString().split("T")[0];

type AvailabilityOffer = {
  roomType: string;
  roomId?: string;
  available: boolean;
  currency: string;
  nightlyRate?: number;
  totalRate?: number;
  offerId?: string;
  source?: string;
};

const addDays = (date: string, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next.toISOString().split("T")[0];
};

const formatDate = (value: string) =>
  value
    ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value))
    : "Select date";

const Reserve = () => {
  const [params] = useSearchParams();
  const requestedRoom = params.get("room");
  const requestedRoomDetail = roomDetails.find((room) => room.slug === requestedRoom);
  const requestedProperty = requestedRoomDetail?.propertyId || params.get("property") || "niche-boutique-hotel";
  const initialProperty = properties.some((property) => property.id === requestedProperty)
    ? requestedProperty
    : "niche-boutique-hotel";

  const [step, setStep] = useState(1);
  const [propertyId, setPropertyId] = useState(initialProperty);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(addDays(today, 1));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState<RoomDetail | undefined>(requestedRoomDetail);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [confirmedBookingId, setConfirmedBookingId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [availabilityOffers, setAvailabilityOffers] = useState<AvailabilityOffer[]>([]);

  const selectedProperty = properties.find((property) => property.id === propertyId) || properties[0];
  const availableRooms = useMemo(() => {
    if (propertyId === "unique-traditional-house") {
      return [];
    }
    return getRoomsByProperty(propertyId);
  }, [propertyId]);
  const nights = useMemo(() => {
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.ceil((end - start) / 86400000);
    return Number.isFinite(diff) && diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const changeProperty = (value: string) => {
    setPropertyId(value);
    setSelectedRoom(undefined);
    setAvailabilityChecked(false);
    setAvailabilityOffers([]);
    setAvailabilityMessage("");
    setStep(1);
  };

  const resetAvailability = () => {
    setSelectedRoom(undefined);
    setAvailabilityChecked(false);
    setAvailabilityOffers([]);
    setAvailabilityMessage("");
  };

  const changeCount = (setter: (value: number) => void, value: number, delta: number, min: number, max: number) => {
    resetAvailability();
    setter(Math.min(max, Math.max(min, value + delta)));
  };

  const toggleExtra = (id: string) => {
    setSelectedExtras((current) =>
      current.includes(id) ? current.filter((extra) => extra !== id) : [...current, id]
    );
  };

  const checkAvailability = async () => {
    setCheckingAvailability(true);
    setAvailabilityChecked(false);
    setAvailabilityMessage("");
    setMessage("");

    try {
      const search = new URLSearchParams({
        propertyId,
        checkIn,
        checkOut,
        adults: String(adults),
        children: String(children),
      });
      const response = await fetch(`/api/availability?${search.toString()}`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Availability could not be loaded.");
      }

      const offers = data.offers || [];
      setAvailabilityOffers(offers);
      setSelectedRoom(undefined);
      setAvailabilityChecked(true);
      setAvailabilityMessage(
        offers.length === 0
          ? "No live Beds24 rates were found for these dates and guests. Try different dates or check that prices/offers are active in Beds24."
          : offers.some((offer: AvailabilityOffer) => offer.source === "beds24")
          ? "Live Beds24 availability loaded."
          : "Demo rates shown until Beds24 credentials and room IDs are configured."
      );
      setStep(1);
    } catch (error) {
      setAvailabilityOffers([]);
      setAvailabilityChecked(true);
      setAvailabilityMessage(error instanceof Error ? error.message : "Availability could not be loaded.");
      setStep(1);
    } finally {
      setCheckingAvailability(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setConfirmedBookingId("");

    if (!selectedRoom && propertyId !== "unique-traditional-house") {
      setMessage("Please choose a room before continuing.");
      setStep(1);
      return;
    }

    if (!firstName || !lastName || !email || !phone) {
      setMessage("Please add your name, email and phone number.");
      setStep(3);
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setMessage("Please enter a valid email address.");
      setStep(3);
      return;
    }

    setSubmitting(true);

    try {
      const selectedOffer = selectedRoom
        ? getOfferForRoom(availabilityOffers, selectedRoom.reserveName)
        : getOfferForRoom(availabilityOffers, "Entire traditional house");

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId,
          propertyName: selectedProperty.name,
          roomType: selectedRoom?.reserveName || "Entire traditional house",
          roomId: selectedOffer?.roomId,
          offerId: selectedOffer?.offerId,
          checkIn,
          checkOut,
          adults,
          children,
          rooms,
          firstName,
          lastName,
          email,
          phone,
          country,
          arrivalTime,
          note,
          extras: selectedExtras,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "The reservation could not be completed.");
      }

      const bookingId = data.result?.bookingId || data.result?.id || data.result?.[0]?.id || "";
      setConfirmedBookingId(bookingId);
      setStep(4);
      setMessage(
        data.result?.demo
          ? "Demo mode: reservation accepted. Add Beds24 credentials to create live bookings."
          : "Reservation created. A confirmation will be sent to your email."
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The reservation could not be completed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-charcoal">
      <section className="relative overflow-hidden bg-charcoal text-white">
        <img src={heroImg} alt="The Niche Collection booking" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-charcoal/72" />

        <div className="relative z-10 container py-8 md:py-12">
          <Link to="/" className="inline-flex items-center gap-3 text-white/80 hover:text-gold transition-colors text-xs tracking-luxe uppercase">
            <ChevronLeft className="h-4 w-4" />
            The Niche Collection
          </Link>

          <div className="pt-16 pb-10 md:pb-14">
            <p className="eyebrow mb-6">Online Booking</p>
            <h1 className="font-serif text-6xl md:text-8xl leading-[0.9] font-light mb-8">
              Book your stay.
            </h1>
            <p className="text-white/72 text-lg leading-relaxed max-w-2xl font-light">
              Choose dates, select a room, add any extras and confirm your reservation without leaving The Niche Collection.
            </p>
          </div>
        </div>
      </section>

      <form onSubmit={submit} className="container -mt-8 relative z-20 pb-20">
        <div className="bg-[#f7f1e6] border border-black/10 shadow-elegant">
          <div className="grid xl:grid-cols-[1fr_auto] gap-0 border-b border-black/10">
            <div className="grid md:grid-cols-2 xl:grid-cols-[1.55fr_1fr_1fr_0.8fr_0.8fr]">
              <SearchField label="Hotel" className="md:col-span-2 xl:col-span-1">
                <select value={propertyId} onChange={(event) => changeProperty(event.target.value)} className="booking-input">
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>{property.name}</option>
                  ))}
                </select>
              </SearchField>
              <SearchField label="Arrival">
                <input
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(event) => {
                    setCheckIn(event.target.value);
                    resetAvailability();
                    if (event.target.value >= checkOut) {
                      setCheckOut(addDays(event.target.value, 1));
                    }
                  }}
                  className="booking-input"
                />
              </SearchField>
              <SearchField label="Departure">
                <input
                  type="date"
                  value={checkOut}
                  min={addDays(checkIn, 1)}
                  onChange={(event) => {
                    setCheckOut(event.target.value);
                    resetAvailability();
                  }}
                  className="booking-input"
                />
              </SearchField>
              <SearchField label="Adults">
                <CompactCounter value={adults} onMinus={() => changeCount(setAdults, adults, -1, 1, 8)} onPlus={() => changeCount(setAdults, adults, 1, 1, 8)} />
              </SearchField>
              <SearchField label="Children">
                <CompactCounter value={children} onMinus={() => changeCount(setChildren, children, -1, 0, 6)} onPlus={() => changeCount(setChildren, children, 1, 0, 6)} />
              </SearchField>
            </div>

            <button
              type="button"
              onClick={checkAvailability}
              disabled={checkingAvailability}
              className="bg-gold text-white px-8 py-6 tracking-luxe uppercase text-xs hover:bg-charcoal transition-colors xl:min-w-52"
            >
              {checkingAvailability ? "Checking..." : "Check Availability"}
            </button>
          </div>

          <div className="grid xl:grid-cols-[1fr_360px]">
            <div className="border-r border-black/10">
              <BookingSteps step={step} setStep={setStep} />

              <div className="p-6 md:p-8">
                {step === 1 && (
                  <section>
                    <div className="mb-8">
                      <p className="eyebrow mb-3">Available Rooms</p>
                      <h2 className="font-serif text-4xl md:text-5xl font-light">
                        Select your room.
                      </h2>
                    </div>

                    {propertyId === "unique-traditional-house" ? (
                      <TraditionalHouseCard selected={propertyId === "unique-traditional-house"} />
                    ) : (
                      <div className="grid gap-5">
                        {availableRooms.map((room) => (
                          <RoomRateCard
                            key={room.slug}
                            room={room}
                            offer={getOfferForRoom(availabilityOffers, room.reserveName)}
                            availabilityChecked={availabilityChecked}
                            selected={selectedRoom?.slug === room.slug}
                            onSelect={() => setSelectedRoom(room)}
                          />
                        ))}
                      </div>
                    )}

                    <div className="mt-8 flex justify-end">
                      <Button
                        type="button"
                        variant="gold"
                        size="xl"
                        onClick={() => {
                          if (!selectedRoom && propertyId !== "unique-traditional-house") {
                            setMessage("Please choose a room before continuing.");
                            return;
                          }
                          setMessage("");
                          setStep(2);
                        }}
                      >
                        Continue
                      </Button>
                    </div>

                    {availabilityMessage && (
                      <div className="mt-6 border border-gold/35 bg-gold/10 p-4 text-sm text-charcoal">
                        {availabilityMessage}
                      </div>
                    )}
                  </section>
                )}

                {step === 2 && (
                  <section>
                    <div className="mb-8">
                      <p className="eyebrow mb-3">Extras</p>
                      <h2 className="font-serif text-4xl md:text-5xl font-light">Personalize your stay.</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                      {extras.map((extra) => (
                        <button
                          key={extra.id}
                          type="button"
                          onClick={() => toggleExtra(extra.id)}
                          className={`text-left border p-6 transition-all ${
                            selectedExtras.includes(extra.id)
                              ? "border-gold bg-gold/10"
                              : "border-black/10 bg-white/55 hover:border-gold/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4 mb-8">
                            <p className="font-serif text-2xl leading-tight">{extra.name}</p>
                            {selectedExtras.includes(extra.id) && <Check className="h-5 w-5 text-gold" />}
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-5">{extra.desc}</p>
                          <p className="fine-link">{extra.price}</p>
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-between gap-4">
                      <Button type="button" variant="goldOutline" size="xl" onClick={() => setStep(1)}>Back</Button>
                      <Button type="button" variant="gold" size="xl" onClick={() => setStep(3)}>Continue</Button>
                    </div>
                  </section>
                )}

                {step === 3 && (
                  <section>
                    <div className="mb-8">
                      <p className="eyebrow mb-3">Guest Info</p>
                      <h2 className="font-serif text-4xl md:text-5xl font-light">Complete your details.</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <Field label="First Name" icon={<UserRound className="h-4 w-4" />}>
                        <input value={firstName} onChange={(event) => setFirstName(event.target.value)} className="reservation-input" placeholder="First name" />
                      </Field>
                      <Field label="Last Name" icon={<UserRound className="h-4 w-4" />}>
                        <input value={lastName} onChange={(event) => setLastName(event.target.value)} className="reservation-input" placeholder="Last name" />
                      </Field>
                      <Field label="Email" icon={<Mail className="h-4 w-4" />}>
                        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="reservation-input" placeholder="you@example.com" />
                      </Field>
                      <Field label="Phone" icon={<Phone className="h-4 w-4" />}>
                        <input type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} className="reservation-input" placeholder="+355 ..." />
                      </Field>
                      <Field label="Country">
                        <input value={country} onChange={(event) => setCountry(event.target.value)} className="reservation-input" placeholder="Country" />
                      </Field>
                      <Field label="Arrival Time">
                        <input type="time" value={arrivalTime} onChange={(event) => setArrivalTime(event.target.value)} className="reservation-input" />
                      </Field>
                    </div>

                    <label className="grid gap-3 mt-5">
                      <span className="text-[10px] tracking-luxe uppercase text-gold">Special Notes</span>
                      <textarea
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder="Airport arrival, celebration, preferred room, or anything we should know."
                        className="min-h-28 border border-black/10 bg-white/65 p-4 text-sm outline-none focus:border-gold resize-none"
                      />
                    </label>

                    <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-between gap-4">
                      <Button type="button" variant="goldOutline" size="xl" onClick={() => setStep(2)}>Back</Button>
                      <Button type="submit" variant="gold" size="xl" disabled={submitting}>
                        {submitting ? "Confirming..." : "Confirm Reservation"}
                      </Button>
                    </div>
                  </section>
                )}

                {step === 4 && (
                  <section className="min-h-[420px] flex items-center">
                    <div>
                      <p className="eyebrow mb-4">Confirmation</p>
                      <h2 className="font-serif text-5xl md:text-6xl font-light mb-8">Your request is received.</h2>
                      <p className="text-muted-foreground max-w-xl leading-relaxed mb-8">{message}</p>
                      {confirmedBookingId && (
                        <p className="fine-link">Booking Reference: {confirmedBookingId}</p>
                      )}
                    </div>
                  </section>
                )}

                {message && step !== 4 && (
                  <div className="mt-6 border border-gold/35 bg-gold/10 p-4 text-sm text-charcoal">
                    {message}
                  </div>
                )}
              </div>
            </div>

            <aside className="bg-charcoal text-white p-7 md:p-8">
              <p className="text-gold tracking-luxe text-[10px] uppercase mb-6">Checkout</p>
              <h3 className="font-serif text-3xl leading-tight font-light mb-8">{selectedProperty.name}</h3>

              <div className="space-y-5 text-sm text-white/68">
                <SummaryRow icon={<CalendarDays className="h-4 w-4" />} label="Dates" value={`${formatDate(checkIn)} - ${formatDate(checkOut)}`} />
                <SummaryRow icon={<Users className="h-4 w-4" />} label="Guests" value={`${adults} adult${adults === 1 ? "" : "s"}, ${children} child${children === 1 ? "" : "ren"}`} />
                <SummaryRow icon={<DoorOpen className="h-4 w-4" />} label="Room" value={propertyId === "unique-traditional-house" ? "Entire traditional house" : selectedRoom?.name || "Select a room"} />
                <SummaryRow icon={<CreditCard className="h-4 w-4" />} label="Payment" value="Handled securely after reservation setup" />
              </div>

              <div className="border-t border-white/12 mt-8 pt-8">
                <p className="text-gold tracking-luxe text-[10px] uppercase mb-2">Stay Length</p>
                <p className="font-serif text-5xl font-light">{nights || 1}</p>
                <p className="text-white/52 text-sm">night{(nights || 1) === 1 ? "" : "s"}</p>
              </div>
            </aside>
          </div>
        </div>
      </form>
    </main>
  );
};

const getOfferForRoom = (offers: AvailabilityOffer[], roomType: string) =>
  offers.find((offer) => offer.roomType === roomType || roomType.includes(offer.roomType) || offer.roomType.includes(roomType));

type SearchFieldProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
};

const SearchField = ({ label, children, className = "" }: SearchFieldProps) => (
  <label className={`p-5 border-b xl:border-b-0 xl:border-r border-black/10 grid gap-3 ${className}`}>
    <span className="text-[10px] tracking-luxe uppercase text-gold">{label}</span>
    {children}
  </label>
);

const BookingSteps = ({ step, setStep }: { step: number; setStep: (step: number) => void }) => {
  const steps = ["Rooms", "Extras", "Guest Info", "Confirmation"];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-black/10">
      {steps.map((label, index) => {
        const value = index + 1;
        return (
          <button
            key={label}
            type="button"
            onClick={() => setStep(value)}
            className={`py-5 px-3 text-[10px] tracking-luxe uppercase border-r border-b sm:border-b-0 border-black/10 transition-colors ${
              step === value ? "bg-charcoal text-white" : "bg-white/35 text-muted-foreground hover:text-gold"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

type RoomRateCardProps = {
  room: RoomDetail;
  offer?: AvailabilityOffer;
  availabilityChecked: boolean;
  selected: boolean;
  onSelect: () => void;
};

const formatMoney = (offer?: AvailabilityOffer) => {
  if (!offer?.totalRate) {
    return "Check dates";
  }

  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: offer.currency || "EUR",
    maximumFractionDigits: 0,
  }).format(offer.totalRate);
};

const RoomRateCard = ({ room, offer, availabilityChecked, selected, onSelect }: RoomRateCardProps) => {
  const unavailable = availabilityChecked && (!offer || offer.available === false);

  return (
  <article className={`grid md:grid-cols-[220px_1fr_auto] gap-6 border p-4 transition-all ${selected ? "border-gold bg-gold/10 shadow-card" : "border-black/10 bg-white/60 hover:border-gold/40 hover:bg-white/80"}`}>
    <img src={room.gallery[0]} alt={room.name} className="h-48 md:h-full w-full object-cover" />
    <div className="py-2">
      <p className="fine-link mb-4">{room.type}</p>
      <h3 className="font-serif text-3xl font-light mb-4">{room.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{room.intro}</p>
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span>{room.capacity}</span>
        <span>/</span>
        <span>{room.highlight}</span>
      </div>
    </div>
    <div className="flex md:flex-col md:items-end justify-between gap-4 py-2">
      <div className="text-right">
        <p className="text-[10px] tracking-luxe uppercase text-gold mb-2">Best Available</p>
        <p className="font-serif text-3xl">{formatMoney(offer)}</p>
        {offer?.nightlyRate ? (
          <p className="text-xs text-muted-foreground mt-1">
            {offer.nightlyRate} {offer.currency} / night
          </p>
        ) : null}
      </div>
      <Button type="button" variant={selected ? "gold" : "goldOutline"} onClick={onSelect} disabled={unavailable}>
        {unavailable ? "Unavailable" : selected ? "Selected" : "Select"}
      </Button>
    </div>
  </article>
  );
};

const TraditionalHouseCard = ({ selected }: { selected: boolean }) => (
  <article className={`border p-6 ${selected ? "border-gold bg-gold/10" : "border-black/10 bg-white/60"}`}>
    <p className="fine-link mb-4">Private House</p>
    <h3 className="font-serif text-4xl font-light mb-4">J&G Unique Traditional House</h3>
    <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
      A restored traditional house with private character, hosted by The Niche Collection.
    </p>
  </article>
);

const CompactCounter = ({ value, onMinus, onPlus }: { value: number; onMinus: () => void; onPlus: () => void }) => (
  <div className="flex items-center gap-3">
    <button type="button" onClick={onMinus} className="h-8 w-8 border border-black/10 inline-flex items-center justify-center hover:border-gold">
      <Minus className="h-3.5 w-3.5" />
    </button>
    <span className="font-serif text-3xl w-7 text-center">{value}</span>
    <button type="button" onClick={onPlus} className="h-8 w-8 border border-black/10 inline-flex items-center justify-center hover:border-gold">
      <Plus className="h-3.5 w-3.5" />
    </button>
  </div>
);

const Field = ({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) => (
  <label className="grid gap-3">
    <span className="inline-flex items-center gap-2 text-[10px] tracking-luxe uppercase text-gold">
      {icon}
      {label}
    </span>
    {children}
  </label>
);

const SummaryRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex gap-4">
    <span className="mt-1 text-gold">{icon}</span>
    <div>
      <p className="text-gold tracking-luxe text-[10px] uppercase mb-1">{label}</p>
      <p>{value}</p>
    </div>
  </div>
);

export default Reserve;
