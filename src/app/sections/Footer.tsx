import { Terminal, Globe, Shield, Mail } from "lucide-react";
import { FOOTER_CONTENT } from "../constants/content";

export const Footer = () => {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 dark:bg-slate-950 border-t border-slate-800 px-4 sm:px-6 lg:px-8 py-16 md:py-24 overflow-hidden relative z-10">
      {/* Background design accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          {/* Company Column */}
          <div className="lg:col-span-2 flex flex-col items-start">
            {/* Logo */}
            <a 
              href="#" 
              onClick={handleScrollToTop}
              className="flex items-center space-x-2 group focus:outline-none mb-6"
            >
              <div className="bg-indigo-600 text-white p-2 rounded-xl group-hover:scale-105 transition-transform duration-300">
                <Terminal size={20} className="stroke-[2.5]" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Accredian
              </span>
            </a>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              {FOOTER_CONTENT.companyDescription}
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all focus:outline-none" aria-label="Network">
                <Globe size={18} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all focus:outline-none" aria-label="Security">
                <Shield size={18} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all focus:outline-none" aria-label="Contact">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          {FOOTER_CONTENT.columns.map((column) => (
            <div key={column.title} className="flex flex-col space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                {column.title}
              </h4>
              <ul className="flex flex-col space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-indigo-400 text-sm font-medium transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          {/* Copyright */}
          <p className="text-slate-500 text-xs font-medium">
            {FOOTER_CONTENT.copyright}
          </p>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {FOOTER_CONTENT.legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
