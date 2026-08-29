'use client';

import { motion } from 'framer-motion';

const team = [
  {
    name: '[Name]',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Over 15 years of operational and strategic management experience leading international trade and commodity export operations across Asia and Europe.',
    initials: 'CE',
  },
  {
    name: '[Name]',
    role: 'Chief Operating Officer (COO)',
    bio: 'Expert in managing maritime logistics, raw material sourcing networks, and industrial quality control systems across archipelago trade routes.',
    initials: 'CO',
  },
  {
    name: '[Name]',
    role: 'Chief Commercial Officer (CCO)',
    bio: 'Specializes in international B2B marketing, market expansion strategy, and establishing global distribution partnerships in the Middle East, Europe, and Americas.',
    initials: 'CC',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-light-gray relative overflow-hidden scroll-mt-20">
      <div className="max-w-[1200px] w-full mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-[72px]"
        >
          <span className="inline-flex items-center gap-1.5 p-0 text-sm font-bold text-primary tracking-[0.1em] uppercase mb-5">
            Board of Directors
          </span>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-secondary font-jakarta mb-5">
            Our Board of Directors
          </h2>
          <p className="text-lg leading-relaxed text-[#555555] max-w-[540px] mx-auto">
            Led by an experienced team in international trade and large-scale manufacturing.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-20px" }}
          variants={{
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
            hidden: { opacity: 0 }
          }}
          className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-7"
        >
          {team.map((member, index) => (
            <motion.div
              variants={{
                visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } },
                hidden: { opacity: 0, y: 40, scale: 0.95 }
              }}
              key={index}
              className="px-7 py-10 rounded-lg text-center relative overflow-hidden bg-white border border-border-line shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-[88px] h-[88px] rounded-full bg-gray-alt flex items-center justify-center mx-auto mb-6 text-[24px] font-extrabold text-secondary font-jakarta border border-border-line">
                {member.initials}
              </div>
              <h3 className="text-[18px] font-extrabold mb-2 text-secondary">{member.name}</h3>
              <p className="text-[12px] font-bold text-primary mb-4 uppercase tracking-[0.1em]">
                {member.role}
              </p>
              <p className="text-[14px] text-[#555555] leading-[1.6]">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
