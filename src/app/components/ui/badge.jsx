import * as React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default:
      "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 shadow-[0_8px_16px_-12px_rgba(37,99,235,0.6)]",
    secondary:
      "bg-gradient-to-br from-slate-100 to-slate-200 text-slate-900 border border-slate-300/60 shadow-[0_4px_12px_-8px_rgba(15,23,42,0.2)]",
    destructive:
      "bg-gradient-to-r from-red-600 to-red-700 text-white border-0 shadow-[0_8px_16px_-12px_rgba(220,38,38,0.6)]",
    outline:
      "text-slate-700 border-2 border-slate-300/80 bg-white/95 shadow-[0_4px_12px_-8px_rgba(15,23,42,0.15)]",
    success:
      "bg-gradient-to-r from-green-600 to-emerald-600 text-white border-0 shadow-[0_8px_16px_-12px_rgba(16,185,129,0.6)]",
    warning:
      "bg-gradient-to-r from-amber-600 to-orange-600 text-white border-0 shadow-[0_8px_16px_-12px_rgba(217,119,6,0.6)]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-300 hover:shadow-lg",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
