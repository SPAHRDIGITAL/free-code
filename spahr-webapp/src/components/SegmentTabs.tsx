import { cn } from "@/lib/utils";

type Item<T extends string> = { id: T; label: string };

type Props<T extends string> = {
  items: Item<T>[];
  value: T;
  onChange: (v: T) => void;
};

export default function SegmentTabs<T extends string>({ items, value, onChange }: Props<T>) {
  return (
    <div className="inline-flex rounded-full border border-white/10 bg-white/6 p-1 backdrop-blur">
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          onClick={() => onChange(it.id)}
          className={cn(
            "rounded-full px-4 py-2 text-xs tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70",
            it.id === value
              ? "bg-lagoon-400/15 text-ink-50 shadow-[inset_0_0_0_1px_rgba(47,203,191,.35)]"
              : "text-ink-200 hover:text-ink-50"
          )}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

