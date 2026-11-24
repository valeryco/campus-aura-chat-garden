import { cn } from "@/lib/utils";

export function AuraMark({ className, spinning }: { className?: string; spinning?: boolean }) {
  return (
    <span className={cn("relative inline-flex size-7 shrink-0 items-center justify-center", className)}>
      <span className={cn("aura-orb absolute inset-0", spinning && "animate-orb")} />
      <span className="absolute inset-[3px] rounded-full bg-background/80 backdrop-blur-sm" />
      <span className="aura-orb relative size-2.5" />
    </span>
  );
}
