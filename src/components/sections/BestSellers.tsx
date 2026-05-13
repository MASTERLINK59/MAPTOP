import React from "react";
import { Link } from "react-router-dom";
import { ProductCard, Product } from "@/src/components/ui/ProductCard";
import { Button } from "@/src/components/ui/Button";
import { ArrowRight } from "lucide-react";

// Mock data
const bestSellers: Product[] = [
  {
    id: "1",
    name: "MacBook Pro 16\" (M2 Pro, 2023)",
    brand: "Apple",
    price: 2450000,
    originalPrice: 2800000,
    condition: "UK Used",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2026&auto=format&fit=crop",
    specs: { processor: "Apple M2 Pro", ram: "16GB Unified", storage: "512GB SSD" },
    rating: 4.9,
    reviews: 124,
    inStock: true,
  },
  {
    id: "2",
    name: "Dell XPS 15 9520 OLED",
    brand: "Dell",
    price: 1350000,
    condition: "UK Used",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=2064&auto=format&fit=crop",
    specs: { processor: "Core i7 12th Gen", ram: "32GB DDR5", storage: "1TB NVMe" },
    rating: 4.8,
    reviews: 89,
    inStock: true,
  },
  {
    id: "3",
    name: "Lenovo ThinkPad T14 Gen 3",
    brand: "Lenovo",
    price: 850000,
    originalPrice: 950000,
    condition: "Brand New",
    image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?q=80&w=2070&auto=format&fit=crop",
    specs: { processor: "Ryzen 7 Pro", ram: "16GB RAM", storage: "512GB SSD" },
    rating: 4.7,
    reviews: 210,
    inStock: true,
  },
  {
    id: "4",
    name: "ASUS ROG Zephyrus G14",
    brand: "ASUS",
    price: 1650000,
    condition: "UK Used",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=2068&auto=format&fit=crop",
    specs: { processor: "Ryzen 9 6900HS", ram: "16GB RAM", storage: "1TB SSD + RX6700S" },
    rating: 4.9,
    reviews: 56,
    inStock: true,
  },
];

export function BestSellers() {
  return (
    <section className="py-20 bg-maptop-gray">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row shadow-sm justify-between items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-maptop-dark tracking-tight">Best Selling Laptops</h2>
            <p className="text-gray-500 mt-2">Highly rated. Fully tested. Ready to ship.</p>
          </div>
          <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-gray-200">
             {["All", "Apple", "Dell", "HP"].map((brand, i) => (
               <button 
                key={brand} 
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${i === 0 ? "bg-maptop-blue text-white" : "text-gray-600 hover:bg-gray-100"}`}
               >
                 {brand}
               </button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/shop">
            <Button variant="outline" size="lg" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
