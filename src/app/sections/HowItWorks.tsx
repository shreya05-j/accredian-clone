import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "../components/SectionWrapper";
import { HOW_IT_WORKS_CONTENT } from "../constants/content";

export const HowItWorks = () => {
  return (
    <SectionWrapper
      id="how-it-works"
      badge={HOW_IT_WORKS_CONTENT.badge}
      title={HOW_IT_WORKS_CONTENT.title}
      subtitle={HOW_IT_WORKS_CONTENT.subtitle}
      bgVariant="default"
    >
      <div className="relative mt-12 md:mt-20">
        {/* Connection Line - Hidden on Mobile, Visible on Desktop */}
        <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-slate-100 dark:bg-slate-800 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full w-full origin-left scale-x-0 animate-[scaleX_2s_ease-out_forwards]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
          {HOW_IT_WORKS_CONTENT.steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center text-center group">
              {/* Step Number Badge / Indicator */}
              <div className="relative mb-8">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Main Circle */}
                <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center font-bold text-3xl font-mono text-slate-400 dark:text-slate-600 relative z-10 group-hover:border-indigo-600 group-hover:text-indigo-600 dark:group-hover:border-indigo-500 dark:group-hover:text-indigo-400 transition-colors duration-300">
                  {step.number}
                  
                  {/* Subtle pulsing dot in active state */}
                  {index === 0 && (
                    <span className="absolute top-1 right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                  )}
                </div>

                {/* Arrow between steps (mobile/tablet only) */}
                {index < HOW_IT_WORKS_CONTENT.steps.length - 1 && (
                  <div className="lg:hidden absolute bottom-[-40px] left-1/2 -translate-x-1/2 text-slate-300 dark:text-slate-700">
                    <ArrowRight size={24} className="rotate-90" />
                  </div>
                )}
              </div>

              {/* Step Content */}
              <div className="flex flex-col items-center max-w-sm px-4">
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Floating background decorative blobs */}
        <div className="absolute -bottom-24 left-1/4 w-72 h-72 bg-indigo-200/20 dark:bg-indigo-500/5 rounded-full blur-3xl -z-20" />
        <div className="absolute -top-24 right-1/4 w-64 h-64 bg-purple-200/20 dark:bg-purple-500/5 rounded-full blur-3xl -z-20" />
      </div>
    </SectionWrapper>
  );
};
