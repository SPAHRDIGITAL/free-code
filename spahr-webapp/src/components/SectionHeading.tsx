import { cn } from "@/lib/utils";

type Props = {
  kicker?: string;
  title: string;
  className?: string;
};

export default function SectionHeading({ kicker, title, className }: Props) {
  return (
    <div className={cn("space-y-2", className)}>
      {kicker ? (
        <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">{kicker}</div>
      ) : null}
      <h2 className="font-display text-3xl leading-[1.05] text-ink-50 sm:text-4xl">{title}</h2>
      <div className="h-px w-16 bg-gradient-to-r from-lagoon-400/70 to-transparent" />
    </div>
  );
}

