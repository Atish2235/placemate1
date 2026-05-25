import * as React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Button = React.forwardRef(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95";

    const variants = {
      default:
        "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_12px_28px_-16px_rgba(49,75,212,0.9)] hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(49,75,212,1)] active:translate-y-0",
      destructive:
        "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-[0_12px_28px_-16px_rgba(220,38,38,0.8)] hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(220,38,38,0.9)]",
      outline:
        "border-2 border-slate-300/80 bg-white/95 text-slate-700 hover:bg-slate-50/80 hover:border-blue-400/60 shadow-[0_4px_12px_-8px_rgba(15,23,42,0.2)] transition-all",
      secondary:
        "bg-gradient-to-br from-slate-100 to-slate-200 text-slate-900 shadow-[0_8px_16px_-12px_rgba(15,23,42,0.3)] hover:from-slate-200 hover:to-slate-300 hover:-translate-y-0.5",
      ghost:
        "text-slate-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-slate-900 transition-all",
      link: "text-blue-600 underline-offset-4 hover:underline hover:text-blue-700 font-semibold",
    };

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-lg px-3 text-xs",
      lg: "h-12 rounded-xl px-8 text-base",
      icon: "h-10 w-10",
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
