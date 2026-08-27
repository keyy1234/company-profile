'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'export@karyautarabersama.com' },
  { icon: Phone, label: 'Phone', value: '+62 811 2345 6789' },
  { icon: MapPin, label: 'Location', value: 'Indonesia (Bitung · Surabaya · Semarang · Jakarta)' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const inputClasses = "w-full px-4 py-3.5 rounded border border-border-line bg-white text-secondary text-sm outline-none transition-all duration-300 font-inter focus:border-primary";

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
            Request a Quote or Inquiry
          </h2>
          <p className="text-lg leading-relaxed text-[#555555] max-w-[540px] mx-auto">
            Tertarik dengan produk kami? Hubungi tim sales kami untuk mendapatkan penawaran harga terbaik dan sampel gratis.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-15 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col gap-5 mb-12">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="p-6 rounded-lg flex items-center gap-4 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-border-line">
                    <div className="w-12 h-12 rounded-lg shrink-0 bg-[rgba(211,84,0,0.05)] border border-[rgba(211,84,0,0.1)] flex items-center justify-center">
                      <Icon size={20} color="#D35400" />
                    </div>
                    <div>
                      <div className="text-xs text-[#888888] font-bold uppercase tracking-[0.08em] mb-1">{item.label}</div>
                      <div className="text-base font-semibold text-secondary">{item.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Banner */}
            <div className="p-8 rounded-lg bg-primary text-white hover:-translate-y-1 transition-transform duration-300 shadow-lg">
              <h4 className="text-lg font-extrabold mb-2.5 text-white">Free Samples Available 📦</h4>
              <p className="text-sm text-white/80 leading-[1.6]">
                Kami menyediakan sampel produk gratis untuk calon mitra B2B (biaya pengiriman ditanggung oleh penerima).
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-10 rounded-lg bg-white shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-border-line"
          >
            {submitted ? (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-10"
              >
                <div className="mb-5 flex justify-center">
                  <CheckCircle size={64} className="text-primary" />
                </div>
                <h3 className="text-2xl font-extrabold mb-3 text-secondary">Message Sent! 🎉</h3>
                <p className="text-[#555555] leading-[1.6]">
                  Thanks for reaching out! We'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} id="contact-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs font-bold text-secondary block mb-2 uppercase tracking-[0.05em]">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className={inputClasses}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-secondary block mb-2 uppercase tracking-[0.05em]">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="text-xs font-bold text-secondary block mb-2 uppercase tracking-[0.05em]">Company Name</label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Your Company (optional)"
                    value={form.company}
                    onChange={e => setForm({ ...form, company: e.target.value })}
                    className={inputClasses}
                  />
                </div>

                <div className="mb-7">
                  <label className="text-xs font-bold text-secondary block mb-2 uppercase tracking-[0.05em]">Your Message *</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Tell us about your requirement, destination country, and volume..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className={`${inputClasses} resize-y min-h-[120px]`}
                  />
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-primary hover:bg-primary-dark text-white hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(211,84,0,0.2)] px-8 py-3.5 rounded font-semibold text-sm transition-all uppercase tracking-wider no-underline flex items-center justify-center gap-2.5 ${
                    loading ? 'opacity-80' : 'opacity-100'
                  }`}
                >
                  {loading ? (
                    <>Sending...</>
                  ) : (
                    <>SEND MESSAGE <Send size={16} /></>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
