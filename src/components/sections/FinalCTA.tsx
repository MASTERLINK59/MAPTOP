import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-white">
      {/* Background with abstract blobs */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-maptop-blue-light to-transparent rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-maptop-accent/20 to-transparent rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-maptop-dark mb-6 tracking-tight leading-tight">
          Get a Reliable Laptop Without <span className="text-transparent bg-clip-text bg-gradient-to-r from-maptop-blue to-blue-400">Overpaying</span>
        </h2>
        
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Premium quality laptops at the best prices. Don't risk your money on unverified sellers. Join thousands of happy MAPTOP customers today.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/shop" className="w-full sm:w-auto">
            <Button size="lg" fullWidth icon={<ArrowRight className="w-5 h-5" />} iconPosition="right" className="shadow-xl shadow-maptop-blue/30 h-14 px-8 text-base">
              Shop Now
            </Button>
          </Link>
          <a href="https://wa.me/2348000000000" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" fullWidth icon={<MessageCircle className="w-5 h-5" />} className="h-14 px-8 text-base">
              WhatsApp Us
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
