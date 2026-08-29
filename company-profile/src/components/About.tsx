'use client';

import { Leaf, Ship, ShieldCheck, Anchor } from 'lucide-react';
import { motion } from 'framer-motion';

const values = [
  { icon: Leaf, title: 'Sustainable Mission', desc: 'Connecting global markets through tailored sustainable energy solutions designed specifically for international commercial and industrial needs.' },
  { icon: Ship, title: 'Export Expertise', desc: 'Mastering extensive logistics and export management expertise to precisely satisfy the quality standards and regulatory preferences of diverse destination countries.' },
  { icon: ShieldCheck, title: 'World-Class Quality', desc: 'Every product is manufactured strictly following established criteria and rigorous international quality benchmarks.' },
  { icon: Anchor, title: 'Global Ports', desc: 'Bitung Port, Surabaya Port, Semarang Port, and Jakarta Port serve as primary loading ports.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden scroll-mt-20">

      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10">

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 p-0 text-sm font-bold text-primary tracking-[0.1em] uppercase mb-5">
              About Us
            </span>
            <div className="w-16 h-1 bg-primary mb-6" />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-secondary font-jakarta mb-6">
              Leading Premium Charcoal Manufacturer & Exporter
            </h2>
            <p className="text-lg leading-relaxed text-[#555555] mb-5">
              PT Karya Utara Bersama is a leading producer and exporter based in Indonesia, leveraging the rich natural resources of the archipelago to deliver premium international-grade Coconut Shell Charcoal Briquettes and Hardwood Charcoal.
            </p>
            <p className="text-base leading-relaxed text-[#555555] mb-9">
              Adhering to a stringent quality control-driven production philosophy from raw material selection through to final processing. We exclusively utilize 100% pure coconut shell with zero chemical additives, as well as premium selected hardwood for our wood charcoal variants.
            </p>

            {/* Progress bars */}
            <div className="flex flex-col gap-6">
              {[
                { skill: 'Fixed Carbon (≥ 75%)', level: 90 },
                { skill: 'Moisture (≤ 8%)', level: 95 },
                { skill: 'Ash Content (≤ 2.5%)', level: 95 },
                { skill: 'Burn Time (2 - 3 Hrs)', level: 100 },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="text-[14px] font-bold text-secondary">{item.skill}</span>
                    <span className="text-[14px] text-primary font-extrabold">Premium Grade</span>
                  </div>
                  <div className="h-2 bg-gray-alt rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.level}%` }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 + (i * 0.15) }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Cards */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20px" }}
            variants={{
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
              hidden: { opacity: 0 }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  variants={{
                    visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
                    hidden: { opacity: 0, y: 40, scale: 0.95 }
                  }}
                  key={index}
                  className={`px-6 py-8 rounded-lg bg-light-gray border border-border-line shadow-[0_4px_12px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:border-primary/20 ${
                    index % 2 === 1 ? 'sm:mt-6' : 'mt-0'
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg bg-[rgba(211,84,0,0.05)] border border-[rgba(211,84,0,0.1)] flex items-center justify-center mb-4">
                    <Icon size={24} color="#D35400" />
                  </div>
                  <h4 className="text-xl font-extrabold mb-2 text-secondary">{item.title}</h4>
                  <p className="text-sm leading-relaxed text-[#555555]">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
