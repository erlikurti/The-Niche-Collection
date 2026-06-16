import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const propertyLinks = [
  { label: "Niche Boutique Hotel", path: "/niche-boutique-hotel" },
  { label: "Villa Niche by Bratheim", path: "/villa-niche" },
  { label: "J&G Unique Traditional House", path: "/unique-traditional-house" },
];

const exploreLinks = [
  { label: "About Us", href: "#about" },
  { label: "The Niche Standard", href: "#five-star" },
  { label: "Book Direct", href: "/reserve" },
];

const Footer = () => {
  return (
    <footer id="footer" className="bg-charcoal text-white/80">
      <div className="container py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex justify-center">
          <Link to="/" className="inline-flex flex-col items-center justify-center text-center leading-none text-white mb-8">
            <span
              style={{
                fontFamily: "'Pinyon Script', cursive",
                fontSize: "clamp(2.75rem, 5vw, 3.5rem)",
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
          </Link>
        </div>

        <div>
          <h4 className="text-white tracking-luxe text-xs uppercase mb-6">Our Properties</h4>
          <ul className="space-y-3">
            {propertyLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.path} className="text-sm text-white/60 hover:text-gold transition-colors font-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white tracking-luxe text-xs uppercase mb-6">Explore</h4>
          <ul className="space-y-3">
            {exploreLinks.map((l) => (
              <li key={l.label}>
                {l.href.startsWith("/") ? (
                  <Link to={l.href} className="text-sm text-white/60 hover:text-gold transition-colors font-light">
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href} className="text-sm text-white/60 hover:text-gold transition-colors font-light">
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white tracking-luxe text-xs uppercase mb-6">Connect</h4>
          <div className="flex gap-3 mb-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="w-10 h-10 border border-white/20 hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
          <p className="text-sm text-white/60 font-light">TheNicheCollection.com</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/40 tracking-luxe uppercase">
          <span>Copyright {new Date().getFullYear()} The Niche Collection</span>
          <span>Privacy / Cookies / Terms</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
