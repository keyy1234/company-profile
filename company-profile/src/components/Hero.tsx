'use client';

import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-secondary pt-32 pb-24 scroll-mt-20">

      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0" 
        style={{ backgroundImage: "url('/hero-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }} 
      />
      
      {/* Gradient Overlays for readability and smooth transition */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent z-0 md:hidden" />

      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-[900px]"
        >
          {/* Badge */}
          <div className="mb-6">
            <span className="text-primary font-extrabold text-sm tracking-[0.1em] uppercase">
              Premium Indonesian Charcoal Exporter
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] tracking-tight mb-8 text-secondary font-jakarta">
            Supplying Premium Coconut Shell Charcoal to Global Markets
          </h1>

          {/* Subheading */}
          <p className="text-lg leading-relaxed text-[#555555] max-w-[640px] mb-12">
            Connecting global connectivity through sustainable energy solutions tailored for international commercial and industrial markets.
          </p>

          {/* CTA Buttons */}
          <div className="flex mb-20">
            <a href="#products" className="text-secondary hover:text-[#555555] font-extrabold text-[13px] sm:text-sm transition-all uppercase tracking-[0.15em] no-underline inline-flex items-center gap-2 group">
              EXPLORE PRODUCTS
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

      </div>

    </section>
  );
}
