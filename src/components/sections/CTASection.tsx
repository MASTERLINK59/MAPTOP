import React from "react";
import { MessageCircle, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { motion } from "motion/react";

export function CTASection() {
  return (
    <section className="py-20 bg-maptop-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-maptop-blue/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-[#25D366]/20 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 bg-[#25D366]/20 text-[#25D366] rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <MessageCircle className="w-10 h-10" />
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Need Help Choosing the Right Laptop?
          </h2>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Chat directly with our laptop experts. Tell us your budget and what you do (coding, design, gaming, or school), and we'll recommend the best options for you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20bd5a] text-white border-none shadow-[0_0_30px_rgba(37,211,102,0.3)]" icon={<MessageCircle className="w-5 h-5" />}>
                Chat with an Expert
              </Button>
            </a>
            <div className="flex items-center gap-2 text-gray-400 bg-white/5 py-3 px-5 rounded-xl border border-white/10">
              <Clock className="w-5 h-5" />
              <span className="text-sm font-medium">Typically replies in <strong className="text-white">2 minutes</strong></span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs sm:text-sm text-gray-400">
            <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#25D366]" /> Real Human Support</div>
            <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#25D366]" /> Honest Recommendations</div>
            <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-[#25D366]" /> Instant Pictures/Videos</div>
          </div>
        </div>
      </div>
    </section>
  );
}
