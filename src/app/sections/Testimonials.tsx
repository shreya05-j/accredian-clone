import { Quote } from "lucide-react";
import { SectionWrapper } from "../components/SectionWrapper";
import { Card, CardContent } from "../components/Card";
import { TESTIMONIALS_CONTENT } from "../constants/content";

export const Testimonials = () => {
  return (
    <SectionWrapper
      id="testimonials"
      badge={TESTIMONIALS_CONTENT.badge}
      title={TESTIMONIALS_CONTENT.title}
      subtitle={TESTIMONIALS_CONTENT.subtitle}
      bgVariant="subtle"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {TESTIMONIALS_CONTENT.items.map((testimonial) => (
          <Card
            key={testimonial.id}
            className="flex flex-col p-8 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden h-full group"
            hoverEffect={true}
          >
            {/* Top decorative Quote mark */}
            <div className="absolute top-6 right-8 text-indigo-50 dark:text-indigo-950 group-hover:text-indigo-100 dark:group-hover:text-indigo-900/50 transition-colors duration-300">
              <Quote size={48} className="fill-current stroke-0" />
            </div>

            {/* Testimonial Quote */}
            <CardContent className="flex-grow text-slate-700 dark:text-slate-300 italic text-base leading-relaxed mb-8 relative z-10">
              "{testimonial.quote}"
            </CardContent>

            {/* Author Info */}
            <div className="flex items-center space-x-4 border-t border-slate-50 dark:border-slate-800 pt-6 mt-auto">
              {/* Avatar Initials Badge */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-base shadow-sm">
                {testimonial.avatarInitials}
              </div>
              
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 dark:text-white text-base">
                  {testimonial.name}
                </span>
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {testimonial.role}
                </span>
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {testimonial.company}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};
