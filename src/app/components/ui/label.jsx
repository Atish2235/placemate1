"use client";

import * as React from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Label = React.forwardRef(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-semibold leading-none text-slate-900 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 transition-colors",
      className
    )}
    {...props}
  />
));
Label.displayName = "Label";

export { Label };
