import { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Badge = forwardRef(({ 
  children, 
  className, 
  variant = "default",
  ...props 
}, ref) => {
  const variants = {
    default: "bg-gradient-to-r from-blue-50 to-indigo-50 text-primary border border-blue-200",
    accent: "bg-gradient-to-r from-amber-50 to-orange-50 text-accent border border-amber-200",
    success: "bg-gradient-to-r from-green-50 to-emerald-50 text-green-600 border border-green-200",
  };
  
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = "Badge";

export default Badge;