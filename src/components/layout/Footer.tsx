import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";

export function Footer() {
  return (
    <footer className="bg-dark text-light pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex flex-col inline-block">
              <span className="font-serif text-3xl font-bold text-secondary leading-tight">Womenz</span>
              <span className="font-sans text-xs tracking-widest text-light uppercase opacity-80">Beauty World</span>
            </Link>
            <p className="font-sans text-sm text-gray-300 leading-relaxed max-w-sm">
              Premium bridal makeup, expert hair styling, skincare treatments, and wellness solutions designed to enhance your natural beauty in Ludhiana.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-light/10 flex items-center justify-center hover:bg-secondary transition-colors text-white">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 font-sans text-sm text-gray-300">
              <li><Link to="/about" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> About Us</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> All Services</Link></li>
              <li><Link to="/gallery" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white">Our Services</h4>
            <ul className="space-y-3 font-sans text-sm text-gray-300">
              <li><Link to="/bridal" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> Bridal Makeup</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> Hair Treatments</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> Skin Care</Link></li>
              <li><Link to="/packages" className="hover:text-secondary transition-colors inline-flex items-center gap-2"><ArrowRight size={14} /> Beauty Packages</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl font-bold mb-6 text-white">Contact Info</h4>
            <ul className="space-y-4 font-sans text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-secondary shrink-0 mt-0.5" />
                <span>#4289/3, 5, Gill Road,<br />Ludhiana, Punjab 141003</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-secondary shrink-0" />
                <a href="tel:09988954773" className="hover:text-secondary transition-colors">09988954773</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-secondary shrink-0" />
                <a href="mailto:info@womenzbeautyworld.com" className="hover:text-secondary transition-colors">info@womenzbeautyworld.com</a>
              </li>
            </ul>
            <div className="mt-8">
              <Button asChild size="sm" variant="secondary" className="w-full">
                <Link to="/contact">Book Appointment</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-light/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-gray-400">
          <p>&copy; {new Date().getFullYear()} Womenz Beauty World Parlour and Clinic. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
