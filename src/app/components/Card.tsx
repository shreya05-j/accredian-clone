import React from "react";
import { cn } from "../../utils/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  borderGradient?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, hoverEffect = true, borderGradient = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl border border-slate-100 bg-white p-6 shadow-sm shadow-slate-100/50 dark:border-slate-800 dark:bg-slate-950 dark:shadow-none",
          hoverEffect && "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none hover:border-slate-200 dark:hover:border-slate-700",
          borderGradient && "relative before:absolute before:inset-0 before:-z-10 before:rounded-2xl before:p-[1px] before:bg-gradient-to-b before:from-indigo-500 before:to-purple-500",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardHeader = ({ className, children, ...props }: CardHeaderProps) => (
  <div className={cn("mb-4 flex items-center space-x-4", className)} {...props}>
    {children}
  </div>
);

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export const CardTitle = ({ className, children, ...props }: CardTitleProps) => (
  <h3 className={cn("text-xl font-semibold tracking-tight text-slate-900 dark:text-white", className)} {...props}>
    {children}
  </h3>
);

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardContent = ({ className, children, ...props }: CardContentProps) => (
  <div className={cn("text-slate-600 dark:text-slate-400 text-base leading-relaxed", className)} {...props}>
    {children}
  </div>
);

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const CardFooter = ({ className, children, ...props }: CardFooterProps) => (
  <div className={cn("mt-6 flex items-center pt-4 border-t border-slate-50 dark:border-slate-900", className)} {...props}>
    {children}
  </div>
);
