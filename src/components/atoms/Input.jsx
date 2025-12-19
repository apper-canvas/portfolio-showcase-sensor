import { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Input = forwardRef(({ 
  className, 
  type = "text",
  error,
  ...props 
}, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        "w-full px-4 py-3 rounded-lg border-2 transition-all duration-200",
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

Input.displayName = "Input";

export default Input;