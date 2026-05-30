import React, { useState } from "react";
import { motion } from "motion/react";
import { Star, Send } from "lucide-react";
import { Button } from "../components/ui/Button";

const TESTIMONIALS = [
  {
    name: "Simran Kaur",
    role: "Bride",
    text: "I booked Womenz Beauty World for my bridal makeup and I can't express how happy I was! The makeup looked flawless and stayed intact throughout the ceremonies. The team was extremely professional and made me feel complete at ease.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1595911475095-23ba61c28f09?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Riya Sharma",
    role: "Regular Client",
    text: "This is my go-to salon in Ludhiana for all hair treatments. I recently got a Keratin treatment done and my hair has never felt this soft and healthy. Highly recommend their services!",
    rating: 5,
    img: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Pooja Verma",
    role: "Party Makeup",
    text: "Got my party makeup done for my sister's wedding. The artists perfectly understood what I wanted. It was subtle, glowing, and elegant just the way I like it. Excellent experience.",
    rating: 4,
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Amanpreet Kaur",
    role: "Skin Clinic Patient",
    text: "The Hydra facial treatment they suggested completely revived my dull skin. The clinic is very hygienic, and they use premium quality products. Definitely worth it.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1570172619644-defd0041d0fb?auto=format&fit=crop&q=80&w=200"
  }
];

export default function Testimonials() {
  const [reviewForm, setReviewForm] = useState({ name: "", email: "", rating: 0, text: "" });
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewForm.rating === 0) {
      alert("Please select a rating!");
      return;
    }
    alert("Thank you for your valuable feedback! Your review has been submitted for approval.");
    setReviewForm({ name: "", email: "", rating: 0, text: "" });
  };

  return (
    <div className="pt-8 bg-background min-h-screen">
      {/* Page Header */}
      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-light mb-4"
          >
            Client Love
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-accent max-w-2xl mx-auto"
          >
            Read what our wonderful clients have to say about their experiences.
          </motion.p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full"
              >
                <div className="flex gap-1 text-secondary mb-6">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} size={18} fill={i < t.rating ? "currentColor" : "none"} />
                   ))}
                </div>
                
                <p className="font-sans text-gray-700 leading-relaxed italic mb-8 grow">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                   <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-accent" />
                   <div>
                     <h4 className="font-serif text-lg font-bold text-dark">{t.name}</h4>
                     <p className="font-sans text-xs text-gray-500 uppercase tracking-widest">{t.role}</p>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Write a Review Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary/5 p-8 md:p-12 rounded-2xl border border-primary/10"
          >
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl font-bold text-dark mb-4">Share Your Experience</h2>
              <p className="font-sans text-gray-600">We would love to hear about your experience at Womenz Beauty World.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-col items-center mb-8">
                <label className="font-sans text-sm font-medium text-dark mb-2">Overall Rating *</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm(prev => ({ ...prev, rating: star }))}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="focus:outline-none transition-transform hover:scale-110 p-1"
                    >
                      <Star 
                        size={32} 
                        fill={(hoveredRating || reviewForm.rating) >= star ? "#D4AF37" : "none"} 
                        className={(hoveredRating || reviewForm.rating) >= star ? "text-secondary" : "text-gray-300"} 
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-sans text-sm font-medium text-dark">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans bg-white"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-sans text-sm font-medium text-dark">Email (Optional)</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={reviewForm.email}
                    onChange={(e) => setReviewForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans bg-white"
                    placeholder="Your Email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="text" className="font-sans text-sm font-medium text-dark">Your Review *</label>
                <textarea 
                  id="text" 
                  required
                  rows={4}
                  value={reviewForm.text}
                  onChange={(e) => setReviewForm(prev => ({ ...prev, text: e.target.value }))}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans resize-none bg-white"
                  placeholder="Tell us about the services you received and your overall experience..."
                ></textarea>
              </div>
              
              <Button type="submit" size="lg" className="w-full gap-2">
                Submit Review <Send size={18} />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
