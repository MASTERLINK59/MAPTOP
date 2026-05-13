import React from "react";
import { Helmet } from "react-helmet-async";
import { Hero } from "@/src/components/sections/Hero";
import { TrustSection } from "@/src/components/sections/TrustSection";
import { Categories } from "@/src/components/sections/Categories";
import { BestSellers } from "@/src/components/sections/BestSellers";
import { WhyChooseUs } from "@/src/components/sections/WhyChooseUs";
import { CTASection } from "@/src/components/sections/CTASection";
import { PerformanceValue } from "@/src/components/sections/PerformanceValue";
import { Testimonials } from "@/src/components/sections/Testimonials";
import { FAQSection } from "@/src/components/sections/FAQ";
import { FinalCTA } from "@/src/components/sections/FinalCTA";

export function Home() {
  return (
    <>
      <Helmet>
        <title>MAPTOP | Premium UK Used & Brand New Laptops in Nigeria</title>
        <meta name="description" content="Buy premium UK used and brand new laptops at the best prices. Affordable, tested, and reliable systems for students, gamers, and businesses with nationwide delivery." />
        <meta name="keywords" content="UK used laptops, affordable laptops, best laptop deals, cheap laptops, student laptops, gaming laptops, business laptops, MAPTOP, buy laptop in Nigeria" />
        <meta property="og:title" content="MAPTOP | Premium UK Used & Brand New Laptops" />
        <meta property="og:description" content="Premium quality laptops at the best prices. Don't risk your money on unverified sellers. Join thousands of happy MAPTOP customers today." />
        <meta property="og:type" content="website" />
      </Helmet>
      <Hero />
      <TrustSection />
      <Categories />
      <BestSellers />
      <WhyChooseUs />
      <CTASection />
      <PerformanceValue />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
