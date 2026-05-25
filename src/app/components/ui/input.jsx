import * as React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-xl border-2 border-slate-300/80 bg-gradient-to-br from-white/98 to-slate-50/95 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400/70 shadow-[0_8px_18px_-14px_rgba(15,23,42,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:border-blue-500/80 focus-visible:ring-2 focus-visible:ring-blue-500/30 focus-visible:shadow-[0_12px_28px_-16px_rgba(49,75,212,0.6)] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };
