import React from "react";
import { Star, PlayCircle } from "lucide-react";
import { motion } from "motion/react";

const reviews = [
  {
    name: "Tunde Adeyemi",
    role: "Software Engineer",
    text: "Bought a MacBook Pro M1 from MAPTOP. The delivery to Abuja was fast, and the laptop was exceptionally clean. Battery cycle count was just 34. Highly recommended!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Sarah Okafor",
    role: "Medical Student",
    text: "As a student on a budget, I was scared of buying a used laptop. The team at MAPTOP walked me through my options and I got a Dell XPS that looks and performs like new.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "David Mensah",
    role: "Video Editor",
    text: "My ASUS ROG arrived yesterday. The packaging was very secure, and the performance is exactly what I need for my 4K renders. Fantastic service.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-maptop-dark mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 text-lg">Real reviews from our community of creators, students, and professionals.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          {/* Video Testimonial Card */}
          <div className="lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden aspect-[3/4] bg-gray-900 group cursor-pointer shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop" 
                alt="Video Testimonial Cover" 
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-maptop-blue/90 text-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-maptop-blue/50">
                  <PlayCircle className="w-8 h-8" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="flex items-center gap-1 text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white font-medium mb-1">"Best tech purchase of the year."</p>
                <p className="text-white/70 text-sm">Emeka - UI Designer</p>
              </div>
            </motion.div>
          </div>

          {/* Text Reviews Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-maptop-gray rounded-3xl p-8 border border-gray-100 ${index === 2 ? 'md:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-700 font-medium leading-relaxed mb-6">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                  <div>
                    <h4 className="font-bold text-maptop-dark text-sm">{review.name}</h4>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
