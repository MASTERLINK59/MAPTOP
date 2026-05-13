import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    question: "Are the UK used laptops tested?",
    answer: "Yes! Every single UK used laptop undergoes a strict 32-point hardware and software diagnostic test before it is listed for sale. We test the battery, screen health, keyboard, trackpad, ports, and CPU performance."
  },
  {
    question: "Do you offer a warranty?",
    answer: "Absolutely. We offer a minimum of 3 months warranty on all UK used laptops, and depending on the brand, 1-3 years warranty on brand new laptops. We also offer extended warranty packages."
  },
  {
    question: "Do you deliver nationwide in Nigeria?",
    answer: "Yes, we ship to all 36 states in Nigeria. Delivery within Lagos takes 24 hours, and outside Lagos takes 48-72 hours via our trusted logistics partners with full freight insurance."
  },
  {
    question: "Can I pay on delivery?",
    answer: "Pay on delivery is available strictly within Lagos for certain orders. For orders outside Lagos, we require payment before shipping, or you can use our approved Escrow partners."
  },
  {
    question: "Are the batteries guaranteed?",
    answer: "Yes. We guarantee a minimum of 3-4 hours of battery life under normal workload for our UK used laptops. For brand new laptops, battery life depends on the manufacturer's spec."
  },
  {
    question: "Do you sell brand-new systems?",
    answer: "Yes, we sell brand-new, factory-sealed laptops from Apple, HP, Dell, Lenovo, and ASUS. They come with original manufacturer warranties."
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-maptop-gray">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-maptop-dark mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-lg">Everything you need to know about buying from MAPTOP.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-maptop-blue shadow-md' : 'border-gray-200 shadow-sm hover:border-blue-200'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-semibold text-maptop-dark pr-8">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 shrink-0 ${openIndex === index ? 'rotate-180 text-maptop-blue' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 pt-0 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
