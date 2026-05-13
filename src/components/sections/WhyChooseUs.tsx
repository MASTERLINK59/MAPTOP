import React from "react";
import { CheckCircle, ShieldCheck, BatteryCharging, HeadphonesIcon } from "lucide-react";
import { motion } from "motion/react";

export function WhyChooseUs() {
  const features = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Strictly Tested Devices",
      desc: "Every used laptop passes a 32-point hardware and software check."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Real Warranty",
      desc: "No excuses. If it's covered under our 3-12 month warranty, we fix or replace it."
    },
    {
      icon: <BatteryCharging className="w-6 h-6" />,
      title: "Guaranteed Battery Health",
      desc: "We don't sell dead batteries. All UK-used systems guarantee excellent battery life."
    },
    {
      icon: <HeadphonesIcon className="w-6 h-6" />,
      title: "Lifetime Support",
      desc: "Even after warranty expires, you get access to our discounted repair services."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-maptop-dark mb-6">
              Why MAPTOP is the <span className="text-maptop-blue">#1 Choice</span>
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We fix the biggest problem in the laptop market: <strong className="text-maptop-dark">Trust</strong>. You don't have to worry about buying a refurbished laptop only to have it break down a week later. Let us handle the quality control.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="mt-1 w-12 h-12 rounded-xl bg-blue-50 text-maptop-blue flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-maptop-dark mb-1">{feature.title}</h4>
                    <p className="text-gray-600">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="absolute inset-0 bg-maptop-blue/5 rounded-[40px] transform rotate-3 scale-105"></div>
            <img 
              src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=2070&auto=format&fit=crop" 
              alt="Quality checking laptop" 
              className="relative z-10 rounded-3xl shadow-xl border border-gray-100 object-cover aspect-[4/5] md:aspect-square lg:aspect-[4/5] w-full"
            />
            
            {/* Overlay badge */}
            <div className="absolute -left-6 bottom-10 z-20 glass-panel p-5 rounded-2xl max-w-xs animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-bold text-maptop-dark">Quality Control</span>
              </div>
              <p className="text-xs text-gray-600 font-medium">Passed: Screen, Keyboard, Battery, CPU Stress Test.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
