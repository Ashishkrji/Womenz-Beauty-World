import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { format, addDays, startOfToday } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { MapPin, Phone, Mail, Clock, Send, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useLocation } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const TIME_SLOTS = [
    "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM",
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    "06:00 PM", "07:00 PM"
  ];
  
  const today = startOfToday();
  
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const packageParam = searchParams.get('package');
    if (packageParam) {
      setFormData(prev => ({
        ...prev,
        service: packageParam.replace(/-/g, ' ')
      }));
    }
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    if (!selectedDate || !selectedTime) {
      alert("Please select both a date and a time slot.");
      return;
    }
    alert("Thank you for your request! We will contact you shortly to confirm your appointment.");
    setFormData({
      name: "", phone: "", email: "", service: "", message: ""
    });
    setSelectedDate(undefined);
    setSelectedTime("");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
            Contact & Booking
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans text-accent max-w-2xl mx-auto"
          >
            Book your appointment or reach out for inquiries.
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-1/3"
            >
              <h2 className="font-serif text-3xl font-bold text-dark mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-dark mb-1">Our Location</h4>
                    <p className="font-sans text-gray-600 leading-relaxed">
                      Womenz Beauty World Parlour and Clinic<br />
                      #4289/3, 5, Gill Road,<br />
                      Ludhiana, Punjab 141003<br />
                      India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-dark mb-1">Contact Details</h4>
                    <a href="tel:09988954773" className="font-sans text-secondary font-semibold hover:text-primary transition-colors block mb-1">09988954773</a>
                    <a href="mailto:info@womenzbeautyworld.com" className="font-sans text-gray-600 hover:text-primary transition-colors block">info@womenzbeautyworld.com</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold text-dark mb-1">Operating Hours</h4>
                    <p className="font-sans text-gray-600">Monday - Sunday</p>
                    <p className="font-sans font-semibold text-dark">10:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-10">
                 <Button asChild variant="outline" className="w-full">
                    <a href="https://wa.me/919988954773" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
                 </Button>
              </div>
            </motion.div>
            
            {/* Booking Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:w-2/3 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100"
            >
              <h2 className="font-serif text-3xl font-bold text-dark mb-6">Book an Appointment</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="font-sans text-sm font-medium text-dark">Full Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="font-sans text-sm font-medium text-dark">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans"
                      placeholder="9988954773"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="font-sans text-sm font-medium text-dark">Email Address (Optional)</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="font-sans text-sm font-medium text-dark">Service Required *</label>
                    <select 
                      id="service" 
                      name="service" 
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans bg-white"
                    >
                      <option value="">Select a Service</option>
                      <option value="Bridal Makeup">Bridal Makeup</option>
                      <option value="Party Makeup">Party/Guest Makeup</option>
                      <option value="Hair Cut & Styling">Hair Cut & Styling</option>
                      <option value="Hair Treatment (Spa/Keratin)">Hair Treatment (Spa/Keratin)</option>
                      <option value="Skin Treatment (Facial)">Skin Treatment (Facial)</option>
                      <option value="Threading/Waxing">Threading/Waxing</option>
                      <option value="Manicure/Pedicure">Manicure/Pedicure</option>
                      <option value="Basic Beauty Package">Basic Beauty Package</option>
                      <option value="Bridal Glow Package">Bridal Glow Package</option>
                      <option value="Premium Bridal Package">Premium Bridal Package</option>
                      <option value="Other">Other / Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2 relative">
                    <label className="font-sans text-sm font-medium text-dark">Preferred Date & Time *</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Date Picker Button */}
                      <button 
                        type="button"
                        onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary flex items-center justify-between text-left font-sans bg-white transition-colors"
                      >
                        <span className={selectedDate ? "text-dark" : "text-gray-400"}>
                          {selectedDate ? format(selectedDate, "PPP") : "Select Appt Date"}
                        </span>
                        <CalendarIcon size={18} className="text-secondary" />
                      </button>
                      
                      {/* Time Slot Picker */}
                      <select 
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary outline-none font-sans bg-white"
                      >
                        <option value="" disabled hidden>Select Time Slot</option>
                        {TIME_SLOTS.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>

                    {/* Popover Calendar */}
                    <AnimatePresence>
                      {isCalendarOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute z-10 top-[80px] left-0 md:left-0 bg-white border border-gray-100 shadow-xl rounded-xl p-4"
                        >
                          <DayPicker 
                            mode="single" 
                            selected={selectedDate} 
                            onSelect={(date) => {
                              setSelectedDate(date);
                              setIsCalendarOpen(false);
                            }}
                            disabled={{ before: today }}
                            className="font-sans"
                            modifiersClassNames={{
                              selected: "bg-secondary text-dark font-bold rounded-full",
                              today: "text-primary font-bold"
                            }}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="font-sans text-sm font-medium text-dark">Additional Details / Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors font-sans resize-none"
                    placeholder="Tell us more about what you're looking for..."
                  ></textarea>
                </div>
                
                <Button type="submit" size="lg" className="w-full gap-2 font-semibold">
                  Submit Request <Send size={18} />
                </Button>
                <p className="text-xs text-gray-500 font-sans text-center mt-4">
                  Submitting this form does not guarantee an appointment. Our team will call you to confirm availability.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full">
        <iframe 
          title="Google Map location of Womenz Beauty World Parlour and Clinic"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11369.323533816654!2d75.8427976!3d30.880816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a828cb0b031b7%3A0x7d28711e40fc784b!2sWomenz%20Beauty%20World%20Parlour%20and%20Clinic!5e0!3m2!1sen!2sin!4v1707572704533!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
