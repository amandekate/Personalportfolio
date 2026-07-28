import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

const variants = {
  primary:
    "border-[#7C3AED] bg-[#7C3AED] text-white shadow-[0_12px_35px_rgba(124,58,237,0.22)] hover:scale-105 hover:border-[#6D28D9] hover:bg-[#6D28D9] hover:shadow-[0_0_28px_rgba(124,58,237,0.26)]",
  secondary:
    "border-[#1F1F1F] bg-transparent text-white hover:scale-105 hover:border-[#7C3AED] hover:bg-white/5 hover:shadow-[0_0_22px_rgba(124,58,237,0.12)]",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg border px-6 py-3 text-sm font-medium no-underline transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
