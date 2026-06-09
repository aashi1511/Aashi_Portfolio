import { Star } from "lucide-react";

export function Marquee({
  items,
  variant = "ink",
  fast = false,
}: {
  items: string[];
  variant?: "ink" | "coral" | "blush";
  fast?: boolean;
}) {
  const tone =
    variant === "ink"
      ? "bg-ink text-cream"
      : variant === "coral"
      ? "bg-coral text-white"
      : "bg-blush text-ink";
  const doubled = [...items, ...items];
  return (
    <div className={`flex overflow-hidden border-y-2 border-ink ${tone}`}>
      <div
        className={`flex shrink-0 items-center gap-6 whitespace-nowrap py-3 [backface-visibility:hidden] [will-change:transform] ${
          fast ? "animate-marquee-fast" : "animate-marquee"
        }`}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-6 text-sm font-semibold uppercase tracking-wide">
            {item}
            <Star size={14} className="fill-current" />
          </span>
        ))}
      </div>
    </div>
  );
}
