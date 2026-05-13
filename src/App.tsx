/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { HelmetProvider } from "react-helmet-async";

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="category/:id" element={<div className="container mx-auto px-4 py-32 text-center text-gray-500 min-h-[60vh] flex items-center justify-center flex-col"><h2 className="text-3xl font-bold mb-4">Shop Category</h2><p>This page is under construction. It will feature filtering and products for the selected category.</p></div>} />
            <Route path="product/:id" element={<div className="container mx-auto px-4 py-32 text-center text-gray-500 min-h-[60vh] flex items-center justify-center flex-col"><h2 className="text-3xl font-bold mb-4">Product Details</h2><p>This page is under construction. It will show detailed specs, images, and add-to-cart options.</p></div>} />
            <Route path="shop" element={<div className="container mx-auto px-4 py-32 text-center text-gray-500 min-h-[60vh] flex items-center justify-center flex-col"><h2 className="text-3xl font-bold mb-4">All Laptops</h2><p>This page is under construction. Comprehensive product listing.</p></div>} />
            <Route path="about" element={<div className="container mx-auto px-4 py-32 text-center text-gray-500 min-h-[60vh] flex items-center justify-center flex-col"><h2 className="text-3xl font-bold mb-4">About MAPTOP</h2><p>This page is under construction.</p></div>} />
            <Route path="cart" element={<div className="container mx-auto px-4 py-32 text-center text-gray-500 min-h-[60vh] flex items-center justify-center flex-col"><h2 className="text-3xl font-bold mb-4">Your Cart</h2><p>This page is under construction.</p></div>} />
            <Route path="*" element={<div className="container mx-auto px-4 py-32 text-center text-gray-500 min-h-[60vh] flex items-center justify-center flex-col"><h2 className="text-5xl font-bold text-maptop-blue mb-4">404</h2><p>The page you are looking for does not exist.</p></div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
