import { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Textarea = forwardRef(({ 
  className,
  error,
  rows = 4,
  ...props 
}, ref) => {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        "w-full px-4 py-3 rounded-lg border-2 transition-all duration-200 resize-none",
        "focus:outline-none focus:ring-2 focus:ring-primary/20",
        error 
          ? "border-red-300 focus:border-red-500" 
          : "border-gray-200 focus:border-primary",
        "placeholder:text-gray-400",
        className
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export default Textarea;