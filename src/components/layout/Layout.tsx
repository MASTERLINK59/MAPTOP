import React from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <main className="flex-1 w-full pt-20 pb-20 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="md:hidden fixed bottom-4 left-4 right-4 z-50 pointer-events-none"
      >
        <div className="flex justify-between items-center gap-2 pointer-events-auto">
          <a 
            href="https://wa.me/2348000000000" 
            target="_blank" 
            rel="noreferrer"
            className="flex-1 bg-[#25D366] text-white p-4 rounded-2xl shadow-xl flex items-center justify-center gap-2 font-bold text-sm tracking-wide"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            Chat with an Expert
          </a>
        </div>
      </motion.div>
    </div>
  );
}
