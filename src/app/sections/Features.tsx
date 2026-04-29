import { Cpu, Shield, Zap, BarChart3, RefreshCw, Users, LucideIcon } from "lucide-react";
import { SectionWrapper } from "../components/SectionWrapper";
import { Card, CardTitle, CardContent } from "../components/Card";
import { FEATURES_CONTENT } from "../constants/content";

// Map icon names to Lucide icon components
const iconMap: Record<string, LucideIcon> = {
  Cpu: Cpu,
  Shield: Shield,
  Zap: Zap,
  BarChart3: BarChart3,
  RefreshCw: RefreshCw,
  Users: Users,
};

export const Features = () => {
  return (
    <SectionWrapper
      id="features"
      badge={FEATURES_CONTENT.badge}
      title={FEATURES_CONTENT.title}
      subtitle={FEATURES_CONTENT.subtitle}
      bgVariant="subtle"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {FEATURES_CONTENT.items.map((item) => {
          const IconComponent = iconMap[item.icon] || Cpu;
          
          return (
            <Card
              key={item.id}
              className="p-8 flex flex-col items-start text-left relative overflow-hidden group border-slate-100 dark:border-slate-800"
              hoverEffect={true}
            >
              {/* Subtle background glow on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/5 to-purple-500/5 rounded-bl-3xl -z-10 group-hover:scale-150 transition-transform duration-500" />
              
              {/* Icon Container */}
              <div className="mb-6 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 p-3 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <IconComponent size={24} className="stroke-[2px]" />
              </div>

              {/* Title */}
              <CardTitle className="mb-3 text-xl font-bold font-sans text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300">
                {item.title}
              </CardTitle>

              {/* Description */}
              <CardContent className="text-slate-600 dark:text-slate-400 text-base leading-relaxed">
                {item.description}
              </CardContent>

              {/* Simple Bottom Line Decor */}
              <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
};
