import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { Button } from "../ui/Button";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Bridal", path: "/bridal" },
  { name: "Packages", path: "/packages" },
  { name: "Gallery", path: "/gallery" },
  { name: "Reviews", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <div className="bg-primary text-light py-2 px-4 md:px-8 text-xs md:text-sm flex justify-between items-center font-sans">
        <div className="flex items-center gap-4">
          <a href="tel:09988954773" className="flex items-center gap-2 hover:text-secondary transition-colors">
            <Phone size={14} />
            <span>09988954773</span>
          </a>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <MapPin size={14} />
          <span>#4289/3, 5, Gill Road, Ludhiana, Punjab</span>
        </div>
      </div>
      
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? "bg-light/95 backdrop-blur-md shadow-sm py-3" : "bg-light py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary leading-tight">Womenz</span>
            <span className="font-sans text-[10px] md:text-xs tracking-widest text-dark uppercase">Beauty World</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-sans text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary" : "text-dark"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button asChild variant="outline" className="hidden xl:inline-flex">
              <a href="https://wa.me/919988954773" target="_blank" rel="noreferrer">WhatsApp</a>
            </Button>
            <Button asChild>
              <Link to="/contact">Book Now</Link>
            </Button>
          </div>

          <button
            className="lg:hidden text-dark p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-light pt-[140px] px-6 pb-6 overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xl font-serif font-medium border-b border-accent pb-4 ${
                    location.pathname === link.path ? "text-primary" : "text-dark"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-4">
                 <Button asChild variant="outline" className="w-full justify-center">
                  <a href="https://wa.me/919988954773" target="_blank" rel="noreferrer">WhatsApp Consultation</a>
                </Button>
                <Button asChild className="w-full justify-center">
                  <Link to="/contact">Book Appointment</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
