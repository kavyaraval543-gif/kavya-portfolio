import { cn } from "@/lib/cn";

const corner =
  "absolute h-3 w-3 border-white/25 transition-colors duration-300 group-hover:border-lime-300/50";

export function CornerFrame({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("group relative", className)}>
      <span className={cn(corner, "left-0 top-0 border-l border-t")} />
      <span className={cn(corner, "right-0 top-0 border-r border-t")} />
      <span className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(corner, "bottom-0 right-0 border-b border-r")} />
      {children}
    </div>
  );
}
