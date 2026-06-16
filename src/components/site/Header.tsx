import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";

const properties = [
  {
    name: "Niche Boutique Hotel",
    path: "/niche-boutique-hotel",
  },
  {
    name: "Villa Niche by Bratheim",
    path: "/villa-niche",
  },
  {
    name: "J&G Unique Traditional House",
    path: "/unique-traditional-house",
  },
];

const links = [
  { label: "The Niche Collection", href: "#five-star" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#footer" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-charcoal/92 backdrop-blur-md py-3 shadow-card" : "bg-transparent py-6"
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center text-white" onClick={() => setOpen(false)}>
          <div className="flex flex-col items-center justify-center text-center leading-none">
            <span
              style={{
                fontFamily: "'Pinyon Script', cursive",
                fontSize: "clamp(2.35rem, 4vw, 3.25rem)",
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: "0px",
                textTransform: "none",
              }}
            >
              The Niche
            </span>

            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "9px",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                marginTop: "4px",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Collection
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          <div className="relative group">
            <button className="flex items-center gap-2 text-white/90 hover:text-gold transition-colors text-xs tracking-luxe uppercase">
              Properties
              <ChevronDown className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
            </button>

            <div className="absolute left-0 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <div className="bg-charcoal/96 backdrop-blur-xl border border-white/10 min-w-[320px] shadow-2xl overflow-hidden">
                {properties.map((property) => (
                  <Link
                    key={property.name}
                    to={property.path}
                    className="block px-6 py-4 text-sm text-white/80 hover:text-gold hover:bg-white/5 transition-all"
                  >
                    {property.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-white/90 hover:text-gold transition-colors text-xs tracking-luxe uppercase"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="gold" size="lg" className="hidden md:inline-flex" asChild>
            <Link to="/reserve">
              Book Now
            </Link>
          </Button>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-charcoal/98 border-t border-white/10 mt-3">
          <nav className="container py-6 flex flex-col gap-5">
            <div className="grid gap-3 border-b border-white/10 pb-5">
              {properties.map((property) => (
                <Link
                  key={property.name}
                  to={property.path}
                  onClick={() => setOpen(false)}
                  className="text-white/90 text-xs tracking-luxe uppercase"
                >
                  {property.name}
                </Link>
              ))}
            </div>

            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white/90 text-xs tracking-luxe uppercase"
              >
                {l.label}
              </a>
            ))}

            <Button variant="gold" size="lg" className="self-start" asChild>
              <Link to="/reserve" onClick={() => setOpen(false)}>
                Book Now
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
