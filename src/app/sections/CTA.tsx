import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "../components/Button";
import { CTA_CONTENT } from "../constants/content";

export const CTA = () => {
  const handleScrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section id="cta" className="relative py-20 md:py-28 bg-white dark:bg-slate-950 overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Decorative background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      {/* Main CTA Card */}
      <div className="max-w-5xl mx-auto relative z-10 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl p-8 md:p-16 text-center border border-slate-800">
        {/* Deep background gradient for the card */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)] z-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.1),transparent_40%)] z-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(15,23,42,0.5),rgba(15,23,42,0.9))] z-0" />

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full mb-6">
            <Sparkles size={14} className="text-indigo-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-200">
              Transform Your Enterprise
            </span>
          </div>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            {CTA_CONTENT.title}
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            {CTA_CONTENT.subtitle}
          </p>

          {/* Button */}
          <Button
            variant="secondary"
            size="lg"
            className="group shadow-xl shadow-indigo-500/30 bg-indigo-600 hover:bg-indigo-700 w-full sm:w-auto"
            onClick={(e: any) => handleScrollTo(e, "#lead-form")}
          >
            {CTA_CONTENT.buttonText}
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>

          {/* Technical badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/5 pt-8 w-full text-slate-400 text-sm font-medium">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              <span>Dedicated Solutions Architect</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              <span>Custom ROI Assessment</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
              <span>Flexible Deployment (Cloud/On-Prem)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
