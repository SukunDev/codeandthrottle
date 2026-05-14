import { ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost"
  size?: "sm" | "md"
}

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded font-mono transition-colors cursor-pointer"
  const sizes = {
    sm: "px-3 py-1.5 text-[12px]",
    md: "px-6 py-2.5 text-[13px]",
  }
  const variants = {
    primary:
      "bg-[#58A6FF] text-[#0D1117] font-medium hover:bg-[#A2C9FF]",
    ghost:
      "border border-[#30363D] text-[#3DDBD9] hover:border-[#3DDBD9] bg-transparent",
  }
  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
