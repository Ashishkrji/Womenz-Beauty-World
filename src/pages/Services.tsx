import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Scissors, Fingerprint, Sparkles, Droplets, ChevronDown } from "lucide-react";

export default function Services() {
  const serviceCategories = [
    {
      id: "hair",
      title: "Hair Services",
      icon: <Scissors size={32} />,
      desc: "Transform your hair with our expert styling and treatment services.",
      img: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800",
      services: [
        "Hair Cut & Styling", "Hair Spa", "Hair Smoothening", 
        "Global Hair Coloring", "Hair Highlights", "Keratin Treatment", "Rebonding"
      ]
    },
    {
      id: "skin",
      title: "Skin Care Treatments",
      icon: <Sparkles size={32} />,
      desc: "Rejuvenate your skin with our clinical and relaxing facial treatments.",
      img: "https://images.unsplash.com/photo-1570172619644-defd0041d0fb?auto=format&fit=crop&q=80&w=800",
      services: [
        "Gold & Diamond Facial", "Fruit Facial", "Hydra Facial",
        "Skin Polishing", "Deep Cleanup", "Anti-Tan Treatment", "Acne Care"
      ]
    },
    {
      id: "threading",
      title: "Threading & Waxing",
      icon: <Fingerprint size={32} />,
      desc: "Gentle and precise hair removal for smooth, flawless skin.",
      img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800",
      services: [
        "Eyebrow Threading", "Upper Lip & Chin", "Full Face Threading",
        "Arms & Legs Waxing", "Full Body Waxing", "Bikini Waxing"
      ]
    },
    {
      id: "nails",
      title: "Hand & Foot Care",
      icon: <Droplets size={32} />,
      desc: "Pamper your hands and feet with our relaxing spa manicures and pedicures.",
      img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
      services: [
        "Classic Manicure", "Classic Pedicure", "Spa Manicure",
        "Spa Pedicure", "Nail Art", "Nail Extensions"
      ]
    }
  ];

  const faqs = [
    {
      question: "How long do the skin treatments usually take?",
      answer: "Most of our standard facials take about 45-60 minutes. Advanced clinical treatments like the Hydra Facial may take between 60 to 90 minutes depending on your skin's specific needs."
    },
    {
      question: "What are the aftercare instructions for hair smoothening or keratin?",
      answer: "We recommend not washing your hair, tying it up, or using clips for at least 48 to 72 hours post-treatment. Use only sulfate-free shampoos and conditioners, which we also provide at our clinic."
    },
    {
      question: "I have sensitive skin. Are your facial products safe for me?",
      answer: "Absolutely! We offer specialized products designed for sensitive and acne-prone skin. Before any treatment, our experts conduct a quick patch test and skin analysis to ensure the products used are completely safe and effective for you."
    },
    {
      question: "How often should I get a facial or cleanup done?",
      answer: "For maintaining a healthy glow and keeping pores clean, we recommend a cleanup every 15 days or a full facial once a month, depending on your skin type and exposure to pollution."
    },
    {
      question: "Do I need to book an appointment for threading or waxing?",
      answer: "While we do accept walk-ins for quick services like threading, we highly recommend booking an appointment for waxing or full-body services to minimize your wait time."
    }
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-8 bg-background">
      {/* Page Header */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-light mb-4"
          >
            Salon & Clinic Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-accent max-w-2xl mx-auto text-lg"
          >
            Comprehensive beauty care tailored to enhance your natural perfection.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-24">
            {serviceCategories.map((category, index) => (
              <div 
                key={category.id} 
                className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}
              >
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 !== 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2 relative"
                >
                   <img src={category.img} alt={category.title} className="w-full rounded-2xl shadow-xl aspect-square object-cover" />
                   <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-primary text-light rounded-full flex items-center justify-center shadow-lg hidden md:flex border-4 border-white">
                      {category.icon}
                   </div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 !== 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2"
                >
                  <div className="flex items-center gap-4 mb-4 text-primary md:hidden">
                     {category.icon}
                  </div>
                  <h2 className="font-serif text-4xl font-bold text-dark mb-4">{category.title}</h2>
                  <p className="font-sans text-gray-600 mb-8 text-lg">{category.desc}</p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {category.services.map((service, i) => (
                      <li key={i} className="flex items-center gap-3 font-sans text-dark">
                        <div className="w-2 h-2 rounded-full bg-secondary"></div>
                        {service}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-dark mb-4">Frequently Asked Questions</h2>
            <p className="font-sans text-gray-600">Everything you need to know about our treatments and aftercare.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors text-left"
                >
                  <span className="font-serif text-xl font-bold text-dark">{faq.question}</span>
                  <ChevronDown 
                    className={`text-secondary transform transition-transform duration-300 shrink-0 ${openFaq === index ? "rotate-180" : ""}`} 
                  />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-gray-50 border-t border-gray-100"
                    >
                      <div className="p-6 font-sans text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
