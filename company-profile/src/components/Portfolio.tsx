'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const advantages = [
  {
    id: 1,
    title: 'Swift Ignition',
    category: 'Performance',
    desc: 'Pengendalian kadar air yang ketat di bawah 8% memastikan proses pengapian berlangsung cepat dan efisien.',
    tech: ['Moisture < 8%', 'Quick Start'],
    image: '/img-swift-ignition.jpg',
  },
  {
    id: 2,
    title: 'Ultra-Low Ash',
    category: 'Quality',
    desc: 'Kadar abu super rendah memastikan area pembakaran bersih dari residu dan memudahkan pembersihan.',
    tech: ['Ash ≤ 2.5-3%', 'Clean Burning'],
    image: '/img-ultra-low-ash.jpg',
  },
  {
    id: 3,
    title: 'Thermal Efficiency',
    category: 'Performance',
    desc: 'Kandungan Fixed Carbon tinggi memberikan intensitas panas yang stabil dengan durasi bakar 2-3 jam.',
    tech: ['Carbon ≥ 75%', '2-3 Hrs Burn Time'],
    image: '/img-thermal-efficiency.jpg',
  },
  {
    id: 4,
    title: 'Smokeless & Odorless',
    category: 'Sensory',
    desc: 'Kualitas sensorik murni tanpa asap dan bau, menjaga kemurnian rasa untuk penggunaan shisha maupun kuliner.',
    tech: ['No Smoke', 'No Odor'],
    image: '/img-smokeless.jpg',
  },
  {
    id: 5,
    title: 'Flexible Geometrics',
    category: 'Customization',
    desc: 'Hadir dalam variasi bentuk populer seperti Cube, Hexagonal, dan Finger, serta melayani ukuran kustom.',
    tech: ['Cube', 'Hexagonal', 'Finger'],
    image: '/img-geometrics.jpg',
  },
  {
    id: 6,
    title: 'Supply Chain Resiliency',
    category: 'Logistics',
    desc: 'Terhubung dari pelabuhan muat utama (Bitung, Surabaya, Semarang, Jakarta) ke rute pelayaran global.',
    tech: ['Direct Export', 'Global Gateway'],
    image: '/img-supply-chain.jpg',
  },
];

export default function Advantages() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="advantages" className="py-24 bg-white relative overflow-hidden scroll-mt-20">

      <div className="max-w-[1200px] w-full mx-auto px-6">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-1.5 p-0 text-sm font-bold text-primary tracking-[0.1em] uppercase mb-5">
            Why Choose Us
          </span>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-secondary font-jakarta mb-5">
            Our Key Advantages
          </h2>
          <p className="text-lg leading-relaxed text-[#555555] max-w-[540px] mx-auto">
            Keunggulan sensorik, efisiensi panas tinggi, dan ketahanan rantai pasok global.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          variants={{
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
            hidden: { opacity: 0 }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {advantages.map((project) => (
            <motion.div
              variants={{
                visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
                hidden: { opacity: 0, y: 40, scale: 0.95 }
              }}
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`rounded-xl overflow-hidden cursor-pointer transition-all duration-300 bg-white border border-border-line ${
                hoveredId === project.id 
                  ? '-translate-y-2 shadow-[0_24px_48px_rgba(0,0,0,0.1)]' 
                  : 'translate-y-0 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
            >
              {/* Image Thumbnail */}
              <div className="h-[200px] relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-700 ${
                    hoveredId === project.id ? 'scale-110' : 'scale-100'
                  }`}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded bg-white/90 backdrop-blur-sm text-xs font-bold text-secondary uppercase tracking-wider shadow-md">
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-[19px] font-extrabold mb-2 text-secondary">{project.title}</h3>
                <p className="text-[14px] text-[#555555] leading-[1.65] mb-5">{project.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-full text-xs font-semibold bg-light-gray text-[#555555] border border-border-line">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
