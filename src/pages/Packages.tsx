import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function Packages() {
  const packages = [
    {
      name: "Basic Beauty",
      price: "₹3,500",
      type: "Monthly Maintenance",
      popular: false,
      features: [
        "Fruit Facial",
        "Classic Manicure & Pedicure",
        "Full Face Threading",
        "Full Arms & Half Legs Waxing",
        "Hair Spa",
      ]
    },
    {
      name: "Bridal Glow",
      price: "₹15,000",
      type: "Pre-Bridal (1 Month)",
      popular: true,
      features: [
        "Diamond Radiance Facial",
        "Spa Manicure & Pedicure",
        "Full Body Waxing",
        "Body Polishing",
        "Advance Hair Spa (2 Sessions)",
        "Thread & Upper Lip",
        "Hair Cut & Styling"
      ]
    },
    {
      name: "Premium Bridal",
      price: "₹35,000",
      type: "Bridal Makeup + Styling",
      popular: false,
      features: [
        "HD/Airbrush Bridal Makeup",
        "Premium Hair Styling",
        "Dupatta & Jewelry Draping",
        "Premium Eyelashes",
        "Nail Art / Extensions",
        "Pre-Bridal Glow Session"
      ]
    }
  ];

  return (
    <div className="pt-8">
      {/* Page Header */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-light mb-4"
          >
            Beauty Packages
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-accent max-w-2xl mx-auto"
          >
            Curated plans for your complete beauty & wellness journey.
          </motion.p>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-sm border p-8 flex flex-col ${
                  pkg.popular ? "border-secondary shadow-lg transform md:-translate-y-4" : "border-gray-200"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-secondary text-dark text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full font-sans">
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="font-serif text-3xl font-bold text-primary mb-2">{pkg.name}</h3>
                  <div className="text-sm text-gray-500 font-sans font-medium uppercase tracking-wider mb-4">{pkg.type}</div>
                  <div className="font-sans text-4xl font-bold text-dark">{pkg.price}</div>
                </div>
                
                <div className="flex-grow space-y-4 mb-8">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check size={20} className="text-secondary shrink-0 mt-0.5" />
                      <span className="font-sans text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button asChild variant={pkg.popular ? "secondary" : "outline"} className={pkg.popular ? "" : "border-primary text-primary hover:bg-primary hover:text-white"}>
                  <Link to={`/contact?package=${pkg.name.replace(/\s+/g, '-')}`}>Book This Package</Link>
                </Button>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-16 max-w-3xl mx-auto">
             <p className="font-sans text-gray-600 mb-6">
               Looking for a custom package? We offer tailored beauty and bridal solutions to perfectly match your specific needs and budget. Custom packages are available for destination weddings, family bookings, and seasonal care.
             </p>
             <Button asChild variant="outline" size="lg">
                <a href="https://wa.me/919988954773" target="_blank" rel="noreferrer">Request Custom Quote on WhatsApp</a>
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
