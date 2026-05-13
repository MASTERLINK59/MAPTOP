import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle, ShieldCheck, Truck, ThumbsUp } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export function Hero() {
  return (
    <section className="relative hero-gradient pt-16 pb-20 lg:pt-24 lg:pb-32 overflow-hidden overflow-x-hidden">

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Text Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left max-w-3xl lg:max-w-xl mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold tracking-wide uppercase mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              #1 Trusted Laptop Plug
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-black leading-tight tracking-tighter mb-6">
              Premium Laptops <br className="hidden md:block" />
              <span className="text-blue-600">You Can Trust.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Affordable. Tested. Reliable. Performance guaranteed for students, creators, gamers, and professionals.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Link to="/category/all" className="w-full sm:w-auto">
                <Button size="lg" fullWidth icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                  Shop Laptops
                </Button>
              </Link>
              <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" fullWidth className="border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white" icon={<MessageCircle className="w-5 h-5" />}>
                  Chat on WhatsApp
                </Button>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 border-t border-gray-100 flex-wrap">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-maptop-blue" />
                <span className="text-sm font-medium text-gray-600">Warranty Included</span>
              </div>
              <div className="flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-maptop-blue" />
                <span className="text-sm font-medium text-gray-600">Tested Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-maptop-blue" />
                <span className="text-sm font-medium text-gray-600">Fast Delivery</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual Content */}
          <motion.div 
            className="flex-1 relative w-full"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="relative z-10 card-shadow overflow-hidden bg-white rounded-3xl p-2 transform rotate-2 aspect-[4/3] max-w-2xl mx-auto hover:rotate-0 transition-transform duration-500">
              {/* Main Laptop Image */}
              <img 
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071&auto=format&fit=crop" 
                alt="Premium Laptop" 
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-4 lg:-right-8 z-20 glass card-shadow -rotate-3 p-5 rounded-2xl flex items-center gap-4 max-w-[240px]"
            >
              <div className="bg-blue-100 text-blue-600 p-2.5 rounded-full">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800 uppercase tracking-tighter">Verified Quality</p>
                <p className="text-[10px] text-gray-500">100-Point Inspection</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-4 lg:-left-8 z-20 bg-white p-4 rounded-2xl card-shadow rotate-3 max-w-[240px]"
            >
              <div className="flex items-center gap-1 mb-1 text-yellow-400">
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
              </div>
              <p className="text-[11px] text-gray-600 italic">"Best laptop I've ever owned. Swift delivery!"</p>
              <p className="text-[10px] font-bold mt-2">— Sarah J., Designer</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
