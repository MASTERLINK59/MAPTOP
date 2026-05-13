import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, MessageSquare, Star, Cpu, HardDrive, Zap } from "lucide-react";
import { Button } from "./Button";
import { motion } from "motion/react";

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  condition: "UK Used" | "Brand New";
  image: string;
  specs: {
    processor: string;
    ram: string;
    storage: string;
  };
  rating: number;
  reviews: number;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden card-shadow hover-lift transition-all duration-300 group flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] bg-maptop-gray p-4 flex items-center justify-center overflow-hidden">
        {discount > 0 && (
          <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            Save {discount}%
          </div>
        )}
        <div className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm text-maptop-dark text-xs font-semibold px-2 py-1 rounded-md border border-gray-100">
          {product.condition}
        </div>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {product.brand}
          </span>
          <div className="flex items-center gap-1 text-yellow-400">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="text-xs font-medium text-gray-600">{product.rating}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`} className="block mb-3">
          <h3 className="font-semibold text-lg text-maptop-dark leading-snug line-clamp-2 hover:text-maptop-blue transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 mb-4 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 p-1.5 rounded-md border border-gray-100">
            <Cpu className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span className="truncate" title={product.specs.processor}>{product.specs.processor}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 p-1.5 rounded-md border border-gray-100">
            <Zap className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span>{product.specs.ram}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 p-1.5 rounded-md border border-gray-100 col-span-2">
            <HardDrive className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span>{product.specs.storage}</span>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xl font-bold text-maptop-dark">₦{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          <div className="grid grid-cols-5 gap-2">
            <Button 
              size="sm" 
              className="col-span-3 text-xs md:text-sm font-semibold"
              icon={<ShoppingCart className="w-4 h-4" />}
            >
              Add to Cart
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="col-span-2 text-xs md:text-sm border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
              icon={<MessageSquare className="w-4 h-4" />}
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
