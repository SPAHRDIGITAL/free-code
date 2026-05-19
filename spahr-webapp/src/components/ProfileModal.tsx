import type { Profile } from "@/content/profiles";
import { cn } from "@/lib/utils";
import { ExternalLink, X } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";

type Props = {
  profile: Profile | null;
  onClose: () => void;
};

export default function ProfileModal({ profile, onClose }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = Boolean(profile);
  const titleId = useMemo(() => (profile ? `profile-${profile.id}-title` : "profile-title"), [profile]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!profile) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Schließen"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative mx-auto w-full max-w-3xl overflow-hidden rounded-t-3xl border border-white/10 bg-ink-950/90 shadow-soft",
          "sm:rounded-3xl"
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">{profile.birth}</div>
            <h3 id={titleId} className="mt-1 truncate font-display text-3xl text-ink-50">
              {profile.name}
            </h3>
            {profile.subtitle ? <div className="mt-2 text-sm text-ink-200">{profile.subtitle}</div> : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-ink-200 transition hover:bg-white/10 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
            aria-label="Schließen"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-6 px-5 py-5 sm:grid-cols-[160px_1fr] sm:px-6">
          <div className="flex items-start gap-4 sm:block">
            <div className="h-20 w-20 overflow-hidden rounded-full ring-1 ring-white/12 sm:h-40 sm:w-40">
              <img src={profile.avatarSrc} alt={profile.name} className="h-full w-full object-cover" />
            </div>
            {profile.tags?.length ? (
              <div className="mt-0 flex flex-wrap gap-2 sm:mt-4">
                {profile.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-ink-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="space-y-4">
            <div className="space-y-3 text-sm leading-relaxed text-ink-100">
              {profile.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {profile.links?.length ? (
              <div className="space-y-2">
                <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">Links</div>
                <div className="flex flex-wrap gap-2">
                  {profile.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs text-ink-200 transition hover:bg-white/10 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}

            {profile.gallery?.length ? (
              <div className="space-y-2">
                <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">Galerie</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {profile.gallery.map((g) => (
                    <a
                      key={g.id}
                      href={g.src}
                      target="_blank"
                      rel="noreferrer"
                      className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-white/16 hover:bg-white/7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                    >
                      <img src={g.src} alt={g.alt} loading="lazy" className="h-44 w-full object-cover transition group-hover:scale-[1.02]" />
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <div className="truncate text-xs text-ink-200">{g.alt}</div>
                        <ExternalLink className="h-4 w-4 text-ink-300" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

