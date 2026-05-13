import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  {
    title: "UK Used Laptops",
    description: "Premium grade, strictly tested.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2026&auto=format&fit=crop",
    link: "/category/uk-used",
    span: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    title: "Brand New Laptops",
    description: "Sealed, original warranty.",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1974&auto=format&fit=crop",
    link: "/category/new",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
  {
    title: "Gaming Laptops",
    description: "High FPS, ultimate power.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=2068&auto=format&fit=crop",
    link: "/category/gaming",
    span: "col-span-1 row-span-1",
  },
  {
    title: "Student Laptops",
    description: "Affordable & reliable.",
    image: "https://images.unsplash.com/photo-1531297180424-dfcd9827042a?q=80&w=1975&auto=format&fit=crop",
    link: "/category/student",
    span: "col-span-1 row-span-1",
  },
  {
    title: "Business Laptops",
    description: "Sleek & secure.",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop",
    link: "/category/business",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
  {
    title: "Accessories",
    description: "Chargers, hubs, & bags.",
    image: "https://images.unsplash.com/photo-1610464878419-f5eb3313bd5b?q=80&w=1974&auto=format&fit=crop",
    link: "/category/accessories",
    span: "col-span-1 md:col-span-2 row-span-1",
  },
];

export function Categories() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-maptop-dark mb-4 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-gray-600 text-lg">
              Find exactly what you need. From affordable student laptops to high-end mobile workstations.
            </p>
          </div>
          <Link to="/categories" className="hidden md:flex items-center gap-2 text-maptop-blue font-semibold hover:underline mt-4 md:mt-0">
            View All Categories <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px]">
          {categories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${category.span}`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
              <img 
                src={category.image} 
                alt={category.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8">
                <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {category.title}
                </h3>
                <p className="text-white/80 mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {category.description}
                </p>
                <div className="inline-flex items-center text-sm font-semibold text-white uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <span className="border-b-2 border-maptop-accent pb-1 mr-2">Shop Now</span>
                  <ArrowRight className="w-4 h-4 text-maptop-accent" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
