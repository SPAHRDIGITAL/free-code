import type { Profile } from "@/content/profiles";
import { cn } from "@/lib/utils";

type Props = {
  profile: Profile;
  onOpen: (id: string) => void;
};

export default function ProfileCard({ profile, onOpen }: Props) {
  return (
    <button
      type="button"
      onClick={() => onOpen(profile.id)}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left",
        "transition hover:-translate-y-0.5 hover:border-white/16 hover:bg-white/7 hover:shadow-soft",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(350px_160px_at_20%_0%,rgba(47,203,191,.20),transparent_60%)] opacity-0 transition group-hover:opacity-100" />
      <div className="relative flex items-center gap-4 p-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-white/12">
          <img
            src={profile.avatarSrc}
            alt={profile.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="truncate font-display text-lg text-ink-50">{profile.name}</div>
          <div className="truncate text-xs tracking-wide text-ink-300">{profile.birth}</div>
          {profile.subtitle ? (
            <div className="mt-2 truncate text-sm text-ink-200">{profile.subtitle}</div>
          ) : null}
        </div>
      </div>
    </button>
  );
}
