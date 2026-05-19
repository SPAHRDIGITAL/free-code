import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";
import { Home, Info, Users, Shield } from "lucide-react";

const items = [
  { id: "start", label: "Start", Icon: Home },
  { id: "ueber-uns", label: "Über uns", Icon: Info },
  { id: "profile", label: "Profile", Icon: Users },
  { id: "impressum", label: "Impressum", Icon: Shield },
];

export default function NavBar() {
  const active = useUiStore((s) => s.activeSection);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 pr-1">
          <div className="h-2.5 w-2.5 rounded-full bg-lagoon-400 shadow-[0_0_0_4px_rgba(10,174,163,.12)]" />
          <div className="hidden text-xs tracking-[0.22em] text-ink-200 sm:block uppercase">SPAHRS</div>
        </div>
        <div className="flex flex-1 items-center justify-end gap-1">
          {items.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs tracking-wide text-ink-200 transition",
                "hover:bg-white/6 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70",
                active === id ? "bg-white/8 text-ink-50" : ""
              )}
            >
              <Icon className="h-4 w-4 opacity-85 transition group-hover:opacity-100" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

