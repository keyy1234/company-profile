'use client';

import { Flame, Box, Package, Settings, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Flame,
    title: 'Coconut Shell Charcoal',
    desc: 'Premium briquettes for Shisha/Hookah made from 100% natural coconut shell.',
    features: ['Moisture ≤ 8%', 'Ash ≤ 2.5% - 3%', 'Fixed Carbon ≥ 75%', 'Smokeless & Odorless', 'Burn Time: 2-3 Hrs'],
  },
  {
    icon: Flame,
    title: 'Hardwood Charcoal',
    desc: 'High-heat hardwood charcoal perfect for BBQ and Culinary applications.',
    features: ['Moisture ≤ 8%', 'Ash ≤ 5%', 'Fixed Carbon ≥ 70%', 'Minimal Smoke', 'Long Lasting'],
  },
  {
    icon: Box,
    title: 'Custom Shapes',
    desc: 'Variasi bentuk geometri fleksibel yang disesuaikan dengan preferensi pasar tujuan.',
    features: ['Cube (Kubus)', 'Hexagonal (Segi Enam)', 'Finger (Silinder/Jari)', 'Custom Dimensions'],
  },
  {
    icon: Package,
    title: 'OEM & Packaging',
    desc: 'Layanan Private Labeling komprehensif dengan berbagai opsi kemasan berstandar ekspor.',
    features: ['1kg, 2kg, 5kg Retail Box', '10kg Bulk Packaging', 'Custom Brand Design'],
  },
];

export default function Services() {
  return (
    <section id="products" className="py-24 bg-light-gray relative overflow-hidden scroll-mt-20">

      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-[72px]"
        >
          <span className="inline-flex items-center gap-1.5 p-0 text-sm font-bold text-primary tracking-[0.1em] uppercase mb-5">
            Our Products
          </span>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-secondary font-jakarta mb-5">
            Export-Grade Charcoal
          </h2>
          <p className="text-lg leading-relaxed text-[#555555] max-w-[560px] mx-auto">
            Menawarkan briket arang batok kelapa dan arang kayu keras kualitas ekspor dengan keunggulan sensorik dan efisiensi panas tinggi.
          </p>
        </motion.div>

        {/* Specs Table */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20 bg-white rounded-lg shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-border-line border-t-4 border-t-primary overflow-hidden"
        >
          <div className="p-6 md:p-10 text-center border-b border-border-line bg-white">
            <h3 className="text-2xl md:text-3xl font-extrabold text-secondary font-jakarta mb-3">Spesifikasi Teknis Produk</h3>
            <p className="text-[#555555] text-sm md:text-base max-w-[600px] mx-auto">Berikut adalah rincian spesifikasi teknis dan parameter mutu produk export-grade kami.</p>
          </div>

          {/* === DESKTOP TABLE (hidden on mobile) === */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-gray text-secondary">
                  <th className="p-6 font-extrabold border-b border-border-line uppercase tracking-wider text-sm">Parameter Mutu</th>
                  <th className="p-6 font-extrabold border-b border-border-line text-center uppercase tracking-wider text-sm">Briket Batok Kelapa<br/><span className="text-xs font-medium text-primary mt-1 block">(Coconut)</span></th>
                  <th className="p-6 font-extrabold border-b border-border-line text-center uppercase tracking-wider text-sm">Arang Kayu Keras<br/><span className="text-xs font-medium text-primary mt-1 block">(Hardwood)</span></th>
                </tr>
              </thead>
              <motion.tbody 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-20px" }}
                variants={{
                  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
                  hidden: { opacity: 0 }
                }}
                className="text-[#555555] text-[15px]"
              >
                <motion.tr variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0, x: -20 } }} className="bg-white border-b border-border-line hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-bold text-secondary">Kadar Air (Moisture)</td>
                  <td className="p-6 text-center font-medium">≤ 8%</td>
                  <td className="p-6 text-center font-medium">≤ 8%</td>
                </motion.tr>
                <motion.tr variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0, x: -20 } }} className="bg-white border-b border-border-line hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-bold text-secondary">Kadar Abu (Ash Content)</td>
                  <td className="p-6 text-center font-medium">≤ 2.5% – 3%</td>
                  <td className="p-6 text-center font-medium">≤ 5%</td>
                </motion.tr>
                <motion.tr variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0, x: -20 } }} className="bg-white border-b border-border-line hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-bold text-secondary">Karbon Terikat (Fixed Carbon)</td>
                  <td className="p-6 text-center font-medium text-secondary">≥ 75%</td>
                  <td className="p-6 text-center font-medium text-secondary">≥ 70%</td>
                </motion.tr>
                <motion.tr variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0, x: -20 } }} className="bg-white border-b border-border-line hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-bold text-secondary">Aroma & Asap (Sensory)</td>
                  <td className="p-6 text-center font-medium">Bebas Bau & Asap</td>
                  <td className="p-6 text-center font-medium">Asap & Bau Minimal</td>
                </motion.tr>
                <motion.tr variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0, x: -20 } }} className="bg-white border-b border-border-line hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-bold text-secondary">Waktu Bakar (Burn Time)</td>
                  <td className="p-6 text-center font-medium">2 – 3 Jam (Tinggi)</td>
                  <td className="p-6 text-center font-medium">Tahan Lama</td>
                </motion.tr>
                <motion.tr variants={{ visible: { opacity: 1, x: 0 }, hidden: { opacity: 0, x: -20 } }} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="p-6 font-bold text-secondary">Klasifikasi HS Code</td>
                  <td className="p-6 text-center font-bold text-primary">4402</td>
                  <td className="p-6 text-center font-bold text-primary">4402</td>
                </motion.tr>
              </motion.tbody>
            </table>
          </div>

          {/* === MOBILE CARDS (hidden on desktop) === */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-20px" }}
            variants={{ visible: { opacity: 1, transition: { staggerChildren: 0.12 } }, hidden: { opacity: 0 } }}
            className="md:hidden divide-y divide-border-line"
          >
            {[
              { param: 'Kadar Air (Moisture)', coconut: '≤ 8%', hardwood: '≤ 8%' },
              { param: 'Kadar Abu (Ash Content)', coconut: '≤ 2.5% – 3%', hardwood: '≤ 5%' },
              { param: 'Karbon Terikat (Fixed Carbon)', coconut: '≥ 75%', hardwood: '≥ 70%', highlight: true },
              { param: 'Aroma & Asap (Sensory)', coconut: 'Bebas Bau & Asap', hardwood: 'Asap & Bau Minimal' },
              { param: 'Waktu Bakar (Burn Time)', coconut: '2–3 Jam (Tinggi)', hardwood: 'Tahan Lama' },
              { param: 'Klasifikasi HS Code', coconut: '4402', hardwood: '4402', isPrimary: true },
            ].map((row, i) => (
              <motion.div
                key={i}
                variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 15 } }}
                className="p-5"
              >
                <p className="text-xs font-extrabold text-secondary uppercase tracking-wider mb-3">{row.param}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-light-gray rounded-lg p-3 text-center">
                    <p className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">Coconut</p>
                    <p className={`text-sm font-bold ${row.isPrimary ? 'text-primary' : 'text-secondary'}`}>{row.coconut}</p>
                  </div>
                  <div className="bg-light-gray rounded-lg p-3 text-center">
                    <p className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">Hardwood</p>
                    <p className={`text-sm font-bold ${row.isPrimary ? 'text-primary' : 'text-secondary'}`}>{row.hardwood}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>

        {/* Services Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          variants={{
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
            hidden: { opacity: 0 }
          }}
          className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
                  hidden: { opacity: 0, y: 40, scale: 0.95 }
                }}
                key={index}
                className="bg-white px-8 py-9 rounded-lg cursor-pointer relative overflow-hidden border border-border-line border-t-3 border-t-primary shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:border-primary/20 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-[50px] h-[50px] rounded-xl bg-[rgba(211,84,0,0.05)] border border-[rgba(211,84,0,0.1)] flex items-center justify-center mb-5">
                  <Icon size={24} color="#D35400" />
                </div>

                <h3 className="text-lg font-bold mb-3 text-secondary font-jakarta">{service.title}</h3>
                <p className="text-[14px] leading-relaxed text-[#555555]">{service.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
