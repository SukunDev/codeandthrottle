interface TagProps {
  children: React.ReactNode
  color?: string
  className?: string
}

export default function Tag({ children, color, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border ${className}`}
      style={
        color
          ? { borderColor: color, color }
          : { borderColor: "#30363D", color: "#C0C7D4" }
      }
    >
      {children}
    </span>
  )
}
