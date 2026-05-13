import React from "react";
import { XCircle, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function PerformanceValue() {
  const comparisons = [
    { label: "Hardware Quality", random: "Unverified / Dust build up", map: "Stripped, cleaned, thermal paste reapplied" },
    { label: "Battery Health", random: "As-is condition (Often terrible)", map: "Guaranteed minimum 3 hours under load" },
    { label: "Operating System", random: "Bloatware, pirated windows", map: "Fresh install, activated, performance tuned" },
    { label: "Warranty", random: "No returns, no refunds", map: "Documented 3-12 month repair/replace warranty" },
    { label: "Charger", random: "Cheap aftermarket replicas", map: "Original manufacturer chargers only" },
  ];

  return (
    <section className="py-20 bg-maptop-dark text-white relative border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">The <span className="text-maptop-accent">MAPTOP</span> Standard</h2>
          <p className="text-gray-400 text-lg">Why serious professionals and gamers choose us over random sellers.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Header Row */}
          <div className="grid grid-cols-12 gap-4 pb-4 border-b border-gray-800 text-sm font-bold text-gray-500 uppercase tracking-widest px-4 md:px-8">
            <div className="col-span-4 md:col-span-4">Metric</div>
            <div className="col-span-4 md:col-span-4 text-center md:text-left">Typical Seller</div>
            <div className="col-span-4 md:col-span-4 text-center md:text-left text-maptop-accent">MAPTOP</div>
          </div>

          {/* Data Rows */}
          <div className="space-y-2 mt-4">
            {comparisons.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="grid grid-cols-12 gap-4 py-4 md:py-6 px-4 md:px-8 bg-white/5 rounded-2xl border border-white/5 items-center hover:bg-white/10 transition-colors"
              >
                <div className="col-span-12 md:col-span-4 text-sm md:text-base font-semibold text-gray-200 mb-2 md:mb-0">
                  {item.label}
                </div>
                
                <div className="col-span-6 md:col-span-4 flex flex-col md:flex-row items-center md:items-start gap-2 text-center md:text-left">
                  <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm text-gray-400">{item.random}</span>
                </div>
                
                <div className="col-span-6 md:col-span-4 flex flex-col md:flex-row items-center md:items-start gap-2 text-center md:text-left">
                  <CheckCircle2 className="w-5 h-5 text-maptop-accent shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm text-white font-medium">{item.map}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
