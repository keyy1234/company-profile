'use client';

import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'headoffice@karyautarabersama.com' },
  { icon: Phone, label: 'Phone', value: '081356713542' },
  { icon: MapPin, label: 'Location', value: 'Indonesia (Bitung · Surabaya · Semarang · Jakarta)' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-light-gray relative overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-[72px]"
        >
          <span className="inline-flex items-center gap-1.5 p-0 text-sm font-bold text-primary tracking-[0.1em] uppercase mb-5">
            Contact Us
          </span>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-secondary font-jakarta mb-5">
            Get In Touch
          </h2>
          <p className="text-lg leading-relaxed text-[#555555] max-w-[540px] mx-auto">
            Contact our team to get the best price quote, free samples, and more information about our products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.6 }}
          className="max-w-[900px] mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="p-8 rounded-lg flex flex-col items-center text-center gap-4 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-border-line hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full shrink-0 bg-[rgba(211,84,0,0.05)] border border-[rgba(211,84,0,0.1)] flex items-center justify-center">
                    <Icon size={28} color="#D35400" />
                  </div>
                  <div>
                    <div className="text-xs text-[#888888] font-bold uppercase tracking-[0.08em] mb-2">{item.label}</div>
                    <div className="text-[15px] font-semibold text-secondary">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
