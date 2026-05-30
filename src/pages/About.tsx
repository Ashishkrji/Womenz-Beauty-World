import { motion } from "motion/react";
import { CheckCircle2, Award, Heart, ShieldCheck } from "lucide-react";

export default function About() {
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
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-accent max-w-2xl mx-auto"
          >
            Discover the story behind Ludhiana's most trusted beauty destination.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bfc1748fac2?auto=format&fit=crop&q=80&w=1000" 
                alt="Womenz Beauty World Interior" 
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full lg:w-1/2"
            >
              <h2 className="font-serif text-4xl font-bold text-dark mb-6">Our Journey to Beauty Excellence</h2>
              <p className="font-sans text-gray-600 mb-6 leading-relaxed">
                Welcome to Womenz Beauty World Parlour and Clinic. Located in the heart of Ludhiana at Gill Road, we are dedicated to providing premium beauty and wellness solutions. Our journey began with a simple mission: to empower women by enhancing their natural beauty in a relaxing and luxurious environment.
              </p>
              <p className="font-sans text-gray-600 mb-8 leading-relaxed">
                Over the years, we have built a beautiful family of satisfied clients, handling hundreds of bridal makeovers and everyday beauty transformations. We pride ourselves on using authentic products, maintaining high hygiene standards, and constantly updating our techniques to bring you the best in the beauty industry.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark font-sans">Certified</h4>
                    <p className="text-sm text-gray-500 font-sans">Professionals</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark font-sans">Passionate</h4>
                    <p className="text-sm text-gray-500 font-sans">About Beauty</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MVV Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-background rounded-2xl shadow-sm"
            >
              <div className="w-16 h-16 bg-primary text-light rounded-full flex items-center justify-center mx-auto mb-6">
                 <ShieldCheck size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-dark mb-4">Our Mission</h3>
              <p className="font-sans text-gray-600">To enhance confidence and beauty through personalized professional beauty care in a hygienic environment.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 bg-primary rounded-2xl shadow-sm text-light"
            >
              <div className="w-16 h-16 bg-secondary text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                 <Award size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-light mb-4">Our Vision</h3>
              <p className="font-sans text-accent">To become Ludhiana's most trusted and sought-after beauty, wellness, and bridal destination.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 bg-background rounded-2xl shadow-sm"
            >
              <div className="w-16 h-16 bg-primary text-light rounded-full flex items-center justify-center mx-auto mb-6">
                 <Heart size={32} />
              </div>
              <h3 className="font-serif text-2xl font-bold text-dark mb-4">Core Values</h3>
              <p className="font-sans text-gray-600">Professionalism, 100% Hygiene, Customer Satisfaction, Quality Service, and Beauty Excellence.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
