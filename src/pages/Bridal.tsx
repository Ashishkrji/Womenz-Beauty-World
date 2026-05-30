import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles, Camera, Heart, Download } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function Bridal() {
  return (
    <div className="pt-8 bg-white">
      {/* Bridal Hero */}
      <section className="relative min-h-[60vh] flex items-center pt-16">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1595911475095-23ba61c28f09?auto=format&fit=crop&q=80&w=2000" 
            alt="Bridal Makeup" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/50 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-light"
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6 text-secondary">
              Bridal Studio
            </h1>
            <p className="font-sans text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
              Your wedding day is one of the most important days of your life. Let our expert artists craft a flawless, radiant look that you will cherish forever.
            </p>
            <Button asChild size="lg" className="bg-secondary text-dark hover:bg-secondary-dark hover:text-white">
              <Link to="/contact">Book Bridal Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Bridal Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-4">Bridal Makeup Services</h2>
            <p className="font-sans text-gray-600 max-w-2xl mx-auto">We offer comprehensive makeup services for all your wedding functions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Traditional HD Bridal",
                desc: "Flawless, high-definition makeup that looks gorgeous in person and on camera.",
                icon: <Camera size={24} className="text-secondary" />
              },
              {
                title: "Airbrush Makeup",
                desc: "Lightweight, long-lasting, water-resistant base for a perfect, natural glow.",
                icon: <Sparkles size={24} className="text-secondary" />
              },
              {
                title: "Reception Makeup",
                desc: "Elegant and glamorous looks designed for evening lighting and grand celebrations.",
                icon: <Heart size={24} className="text-secondary" />
              },
              {
                title: "Engagement Makeup",
                desc: "Soft, romantic, and beautiful styling for your ring ceremony.",
                icon: <Sparkles size={24} className="text-secondary" />
              },
              {
                title: "Party Makeup",
                desc: "Stunning looks for bridesmaids, family members, and wedding guests.",
                icon: <Heart size={24} className="text-secondary" />
              },
              {
                title: "Pre-Bridal Packages",
                desc: "Complete 1-month or 3-month grooming packages to prepare your skin and hair.",
                icon: <Camera size={24} className="text-secondary" />
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-accent hover:border-secondary transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="font-sans text-gray-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-primary text-center">
         <div className="container mx-auto px-4">
            <h2 className="font-serif text-4xl font-bold text-light mb-6">Ready to discuss your dream look?</h2>
            <p className="font-sans text-accent max-w-2xl mx-auto mb-10 text-lg">We recommend booking your bridal makeup at least 2 months in advance to ensure availability.</p>
            <div className="flex justify-center gap-4">
               <Button asChild size="lg" variant="secondary">
                 <Link to="/contact">Book Now</Link>
               </Button>
               <Button asChild size="lg" variant="outline" className="text-light border-light hover:bg-light hover:text-primary">
                 <a href="/packages">View Packages</a>
               </Button>
            </div>
         </div>
      </section>
    </div>
  );
}
