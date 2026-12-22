import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "outline";
};

const variants = {
  primary: "bg-primary text-white hover:opacity-90",
  secondary: "bg-secondary text-text hover:bg-accent",
  outline: "border border-primary text-primary hover:bg-secondary",
};

export function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`
        inline-flex items-center justify-center
        rounded-button px-6 py-3
        font-medium transition-colors
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}