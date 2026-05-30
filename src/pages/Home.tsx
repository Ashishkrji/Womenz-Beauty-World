import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gray-900 pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=2000" 
            alt="Beautiful Indian Bride" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-light"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="flex text-secondary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-secondary opacity-50" : ""} />
                ))}
              </div>
              <span className="text-sm font-sans tracking-wide">4.1 Star Rating (28+ Reviews)</span>
            </div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6">
              Reveal Your Most <span className="text-secondary">Beautiful</span> Self
            </h1>
            
            <p className="font-sans text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-xl">
              Premium bridal makeup, expert hair styling, skincare treatments, beauty services, and wellness solutions designed to enhance your natural beauty.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to="/contact">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-secondary text-secondary hover:bg-secondary hover:text-dark">
                <a href="https://wa.me/919988954773" target="_blank" rel="noreferrer">WhatsApp Consultation</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust & Social Proof Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: "28+", subtitle: "Customer Reviews" },
              { title: "10+", subtitle: "Years Experience" },
              { title: "Premium", subtitle: "Beauty Products" },
              { title: "Expert", subtitle: "Bridal Artists" },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <h3 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-2">{stat.title}</h3>
                <p className="font-sans text-sm md:text-base text-gray-600 font-medium uppercase tracking-wider">{stat.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Short About Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" 
                  alt="Salon Experience" 
                  className="rounded-t-full shadow-2xl"
                />
                <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-lg shadow-xl hidden md:block">
                  <div className="font-serif text-3xl font-bold text-primary mb-1">Top Rated</div>
                  <div className="font-sans text-sm text-gray-500">Beauty Clinic in Ludhiana</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-[2px] bg-secondary"></div>
                <span className="font-sans text-primary uppercase tracking-widest text-sm font-semibold">About Us</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-6 leading-tight">
                Your Trusted Beauty Destination in Ludhiana
              </h2>
              <p className="font-sans text-gray-600 mb-6 leading-relaxed">
                Womenz Beauty World Parlour and Clinic offers premium bridal makeup, salon services, skincare treatments, and personalized beauty consultations. We focus on helping women look and feel confident through professional beauty services delivered in a comfortable and hygienic environment.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                   "Professional & Experienced Staff",
                   "100% Hygienic Environment",
                   "Premium & Authentic Products",
                   "Personalized Beauty Consultations"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="text-secondary shrink-0 mt-0.5" size={20} />
                    <span className="font-sans text-dark">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button asChild>
                <Link to="/about">Read More About Us</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-12 h-[2px] bg-secondary"></div>
              <span className="font-sans text-primary uppercase tracking-widest text-sm font-semibold">Our Expertise</span>
              <div className="w-12 h-[2px] bg-secondary"></div>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-dark mb-4">Premium Beauty Services</h2>
            <p className="font-sans text-gray-600 max-w-2xl mx-auto">Experience our wide range of professional beauty services tailored to enhance your natural glow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Bridal Makeup",
                desc: "HD and airbrush makeup for your special day. Look flawless and stunning.",
                img: "https://images.unsplash.com/photo-1595911475095-23ba61c28f09?auto=format&fit=crop&q=80&w=800",
                link: "/bridal"
              },
              {
                title: "Hair Services",
                desc: "Expert styling, coloring, spa, and keratin treatments by professionals.",
                img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
                link: "/services"
              },
              {
                title: "Skin Treatments",
                desc: "Rejuvenating facials, skin polishing, and anti-aging clinic solutions.",
                img: "https://images.unsplash.com/photo-1570172619644-defd0041d0fb?auto=format&fit=crop&q=80&w=800",
                link: "/services"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-t-2xl mb-4 aspect-[4/3]">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/40 transition-colors duration-300"></div>
                </div>
                <div className="bg-background p-8 rounded-b-2xl shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                  <h3 className="font-serif text-2xl font-bold text-primary mb-3">{service.title}</h3>
                  <p className="font-sans text-gray-600 mb-6">{service.desc}</p>
                  <Link to={service.link} className="inline-flex items-center gap-2 font-sans font-semibold text-secondary group-hover:text-primary transition-colors">
                    Explore Service <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
             <Button asChild variant="outline" size="lg">
                <Link to="/services">View All Services</Link>
             </Button>
          </div>
        </div>
      </section>
      
      {/* Bridal Banner */}
      <section className="relative py-24 bg-primary overflow-hidden">
         <div className="absolute inset-0 opacity-20">
            <svg patternUnits="userSpaceOnUse" width="100" height="100" className="w-full h-full">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
         </div>
         <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-light mb-6">Your Perfect Bridal Look Starts Here</h2>
            <p className="font-sans text-accent max-w-2xl mx-auto mb-10 text-lg">
              Book a consultation with our bridal specialists and let us craft a breathtaking look for your wedding day.
            </p>
            <Button asChild variant="secondary" size="lg">
                <Link to="/bridal">Explore Bridal Packages</Link>
            </Button>
         </div>
      </section>

    </div>
  );
}
