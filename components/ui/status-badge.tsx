import { cn } from "@/lib/cn";

type Tone = "accent" | "warn" | "neutral";

const tones: Record<Tone, string> = {
  accent: "border-accent/25 bg-accent/[0.07] text-accent",
  warn: "border-warn/25 bg-warn/[0.07] text-warn",
  neutral: "border-line-strong bg-white/[0.02] text-muted",
};

export function StatusBadge({
  children,
  tone = "neutral",
  dot = true,
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs leading-none",
        tones[tone],
        className,
      )}
    >
      {dot ? (
        <span
          className="h-1 w-1 rounded-full bg-current"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded border border-line px-2 py-1 font-mono text-xs leading-none text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
