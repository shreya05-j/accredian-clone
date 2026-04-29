import React from "react";
import { cn } from "../../utils/cn";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  bgVariant?: "default" | "subtle" | "dark" | "gradient";
  alignHeader?: "center" | "left";
}

export const SectionWrapper = ({
  id,
  badge,
  title,
  subtitle,
  children,
  bgVariant = "default",
  alignHeader = "center",
  className,
  ...props
}: SectionWrapperProps) => {
  const [sectionRef, isVisible] = useIntersectionObserver({
    triggerOnce: true,
    threshold: 0.1,
  });

  const backgrounds = {
    default: "bg-white dark:bg-slate-950",
    subtle: "bg-slate-50 dark:bg-slate-900/50",
    dark: "bg-slate-900 text-white dark:bg-slate-950",
    gradient: "bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900",
  };

  return (
    <section
      id={id}
      ref={sectionRef}
      className={cn(
        "py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden transition-all duration-1000",
        backgrounds[bgVariant],
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
        className
      )}
      {...props}
    >
      <div className="max-w-7xl mx-auto relative">
        {(badge || title || subtitle) && (
          <div
            className={cn(
              "max-w-3xl mb-16 md:mb-24 flex flex-col",
              alignHeader === "center" ? "mx-auto text-center items-center" : "text-left items-start"
            )}
          >
            {badge && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 dark:text-indigo-400 mb-4 border border-indigo-100 dark:border-indigo-800">
                {badge}
              </span>
            )}
            
            {title && (
              <h2 className={cn(
                "text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight",
                bgVariant === "dark" && "text-white"
              )}>
                {title}
              </h2>
            )}
            
            {subtitle && (
              <p className={cn(
                "mt-4 text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed",
                bgVariant === "dark" && "text-slate-300"
              )}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        
        {children}
      </div>
    </section>
  );
};
