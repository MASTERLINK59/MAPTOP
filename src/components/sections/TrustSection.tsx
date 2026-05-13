import React from "react";
import { Star, Shield, Award, Truck, Lock } from "lucide-react";
import { motion } from "motion/react";

export function TrustSection() {
  const stats = [
    { label: "Happy Customers", value: "5,000+" },
    { label: "Laptops Sold", value: "8,500+" },
    { label: "States Delivered", value: "36" },
    { label: "Years Experience", value: "7+" },
  ];

  return (
    <section className="py-16 bg-maptop-gray">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-maptop-dark mb-4">
            Trusted by students, businesses & creators
          </h2>
          <p className="text-gray-600">
            We don't just sell laptops; we provide peace of mind. Every device passes our strict 32-point quality check before it gets to you.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl card-shadow border border-gray-100 text-center"
            >
              <div className="text-3xl lg:text-4xl font-extrabold text-maptop-blue mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Shield className="w-8 h-8 text-maptop-blue" />,
              title: "Warranty Guarantee",
              description: "Minimum 3-month warranty on all UK used, 1-year on brand new.",
            },
            {
              icon: <Truck className="w-8 h-8 text-maptop-blue" />,
              title: "Nationwide Delivery",
              description: "Fast, insured shipping to anywhere in Nigeria within 24-48 hours.",
            },
            {
              icon: <Award className="w-8 h-8 text-maptop-blue" />,
              title: "Strictly Tested",
              description: "Battery, performance, and hardware tested for 100% reliability.",
            },
            {
              icon: <Lock className="w-8 h-8 text-maptop-blue" />,
              title: "Secure Payments",
              description: "Pay securely online, or choose escrow options for peace of mind.",
            },
          ].map((feature, i) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="bg-blue-50 p-4 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-maptop-dark mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
