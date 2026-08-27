'use client';

import { ArrowUpRight } from 'lucide-react';
import { FiLinkedin, FiTwitter, FiInstagram, FiGithub } from 'react-icons/fi';

const footerLinks = {
  Company: ['About Us', 'Sustainable Mission', 'Export Gateway'],
  Products: ['Coconut Shell Charcoal', 'Hardwood Charcoal', 'Custom Shapes', 'OEM Services'],
  Export_Info: ['Logistics', 'Quality Standards', 'HS Code 4402', 'Incoterms'],
};

const socials = [
  { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  { icon: FiTwitter, href: '#', label: 'Twitter' },
  { icon: FiInstagram, href: '#', label: 'Instagram' },
  { icon: FiGithub, href: '#', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-[#222222] relative overflow-hidden">
      
      {/* Top accent line */}
      <div className="h-[3px] bg-primary" />

      {/* Main footer */}
      <div className="max-w-[1200px] w-full mx-auto px-6 pt-[72px] pb-[48px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 mb-16">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="text-[20px] font-extrabold text-white font-jakarta tracking-tight uppercase">
                PT Karya Utara Bersama
              </span>
            </div>
            <p className="text-[14px] text-gray-400 leading-[1.7] mb-7 max-w-[260px]">
              Produsen dan eksportir briket arang batok kelapa dan arang kayu keras kualitas premium skala internasional.
            </p>
            <div className="flex gap-2.5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-[38px] h-[38px] rounded bg-[#1a1a1a] border border-[#333333] flex items-center justify-center text-gray-400 no-underline transition-all duration-300 hover:bg-primary hover:border-primary hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h5 className="text-[13px] font-extrabold text-white uppercase tracking-[0.08em] mb-5">
                {category}
              </h5>
              <ul className="list-none flex flex-col gap-3 p-0 m-0">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[14px] text-gray-400 no-underline transition-colors duration-300 inline-flex items-center gap-1 font-medium hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* HS Code Banner instead of Newsletter */}
        <div className="p-8 md:px-10 md:py-8 rounded-lg mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#1a1a1a] border border-[#333333]">
          <div>
            <h4 className="text-[18px] font-extrabold mb-1.5 text-white">Export Information 🚢</h4>
            <p className="text-[14px] text-gray-400">Products are shipped under International HS Code: <strong className="text-white">4402</strong> (Wood charcoal, including shell or nut charcoal, whether or not agglomerated).</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 pt-6 border-t border-[#222222]">
          <p className="text-[13px] text-gray-500 m-0">
            © {new Date().getFullYear()} PT Karya Utara Bersama. All rights reserved.
          </p>
          <div className="flex gap-6 flex-wrap">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-[13px] text-gray-500 no-underline transition-colors duration-300 font-medium hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
