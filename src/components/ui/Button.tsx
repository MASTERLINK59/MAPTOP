import React from "react";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg" | "icon";
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      icon,
      iconPosition = "left",
      fullWidth = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group";

    const variants = {
      primary: "bg-blue-600 text-white shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] hover:bg-blue-700",
      secondary: "bg-black text-white hover:bg-gray-800",
      outline: "bg-white border border-gray-200 text-black hover:bg-gray-50",
      ghost: "hover:bg-gray-100 text-gray-600",
      glass: "glass text-black hover:bg-white/80 transition-all",
    };

    const sizes = {
      sm: "h-9 px-5 rounded-full text-xs",
      md: "h-11 px-6 rounded-full text-sm",
      lg: "h-14 px-8 rounded-2xl text-lg",
      icon: "h-11 w-11 rounded-full",
    };

    return (
      <motion.button
        whileTap={{ scale: 0.98 }}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth ? "w-full" : "",
          className
        )}
        ref={ref}
        {...props}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        )}
        <span className="relative z-10 flex items-center gap-2">
          {icon && iconPosition === "left" && icon}
          {children}
          {icon && iconPosition === "right" && icon}
        </span>
      </motion.button>
    );
  }
);
Button.displayName = "Button";
