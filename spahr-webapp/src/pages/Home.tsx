import NavBar from "@/components/NavBar";
import ProfileCard from "@/components/ProfileCard";
import ProfileModal from "@/components/ProfileModal";
import SectionHeading from "@/components/SectionHeading";
import SegmentTabs from "@/components/SegmentTabs";
import { profiles, profileTypes } from "@/content/profiles";
import { site } from "@/content/site";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";
import { Mail, Phone, Sparkles } from "lucide-react";
import { useMemo } from "react";

const sections = ["start", "ueber-uns", "profile", "impressum"];

export default function Home() {
  const filterType = useUiStore((s) => s.filterType);
  const setFilterType = useUiStore((s) => s.setFilterType);
  const openProfileId = useUiStore((s) => s.openProfileId);
  const openProfile = useUiStore((s) => s.openProfile);
  const closeProfile = useUiStore((s) => s.closeProfile);
  const setActiveSection = useUiStore((s) => s.setActiveSection);

  useScrollSpy(sections, setActiveSection, { rootMargin: "-20% 0px -55% 0px" });

  const filtered = useMemo(
    () => profiles.filter((p) => p.type === filterType),
    [filterType]
  );
  const activeProfile = useMemo(
    () => profiles.find((p) => p.id === openProfileId) ?? null,
    [openProfileId]
  );

  return (
    <div className="min-h-screen">
      <NavBar />

      <main className="pt-16">
        <section id="start" className="relative">
          <div className="absolute inset-0">
            <img src={site.heroImage} alt="" className="h-full w-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/70 to-ink-950" />
            <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_15%_10%,rgba(47,203,191,.20),transparent_60%)]" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-6">
                <div className="space-y-1 text-sm text-ink-200">
                  {site.domains.map((d) => (
                    <a
                      key={d.href}
                      href={d.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block w-fit rounded-md px-2 py-1 transition hover:bg-white/6 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                    >
                      {d.label}
                    </a>
                  ))}
                </div>

                <div className="space-y-4">
                  <h1 className="font-display text-5xl leading-[0.95] text-lagoon-300 sm:text-6xl">
                    {site.title}
                  </h1>
                  <div className="text-sm tracking-[0.22em] text-ink-100 uppercase">{site.subtitle}</div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="#profile"
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-5 py-3 text-xs tracking-wide text-ink-50",
                      "transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                    )}
                  >
                    <Sparkles className="h-4 w-4" />
                    Profile entdecken
                  </a>
                  <a
                    href="#impressum"
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-950/30 px-5 py-3 text-xs tracking-wide text-ink-200",
                      "transition hover:bg-white/6 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                    )}
                  >
                    Impressum & Rechtliches
                  </a>
                </div>
              </div>

              <div className="w-full max-w-sm">
                <div className="rounded-3xl border border-white/10 bg-ink-950/55 p-5 backdrop-blur">
                  <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">Kurzprofil</div>
                  <div className="mt-3 space-y-3">
                    {site.about.highlights.map((h) => (
                      <div key={h.label} className="flex items-start justify-between gap-4">
                        <div className="text-xs text-ink-300">{h.label}</div>
                        <div className="text-right text-sm text-ink-50">{h.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ueber-uns" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading kicker="Einblick" title={site.about.title} />
          <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_320px]">
            <div className="space-y-4 text-sm leading-relaxed text-ink-100">
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">Highlights</div>
              <div className="mt-4 space-y-4">
                {site.about.highlights.map((h) => (
                  <div key={h.label} className="space-y-1">
                    <div className="text-xs text-ink-300">{h.label}</div>
                    <div className="text-sm text-ink-50">{h.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="profile" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading kicker="Menschen & Tiere" title="Profile" />
            <SegmentTabs
              items={profileTypes}
              value={filterType}
              onChange={(v) => setFilterType(v)}
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProfileCard key={p.id} profile={p} onOpen={openProfile} />
            ))}
          </div>
        </section>

        <section id="impressum" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading kicker="Kontakt" title={site.legal.title} />

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">{site.legal.responsibilityTitle}</div>
              <p className="mt-3 text-sm leading-relaxed text-ink-100">{site.legal.responsibilityText}</p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <div className="text-xs text-ink-300 uppercase tracking-[0.22em]">Anschrift</div>
                  <div className="text-sm text-ink-50">
                    {site.legal.addressLines.map((l) => (
                      <div key={l}>{l}</div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <a
                    href={`mailto:${site.legal.email}`}
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs text-ink-200 transition hover:bg-white/10 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                  >
                    <Mail className="h-4 w-4" />
                    {site.legal.email.toUpperCase()}
                  </a>
                  <a
                    href={`tel:${site.legal.phone.split(" ").join("")}`}
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs text-ink-200 transition hover:bg-white/10 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                  >
                    <Phone className="h-4 w-4" />
                    {site.legal.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">{site.legal.toolsTitle}</div>
              <p className="mt-3 text-sm text-ink-100">{site.legal.toolsIntro}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {site.legal.tools.map((t) => (
                  <a
                    key={t.href}
                    href={t.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs text-ink-200 transition hover:bg-white/10 hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
                  >
                    {t.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">{site.legal.warrantyTitle}</div>
              <p className="mt-3 text-sm leading-relaxed text-ink-100">{site.legal.warrantyText}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-xs tracking-[0.22em] text-ink-300 uppercase">{site.legal.privacyTitle}</div>
              <p className="mt-3 text-sm leading-relaxed text-ink-100">{site.legal.privacyText}</p>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-xs text-ink-300 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>©{new Date().getFullYear()} Familie Spahr</div>
            <div className="flex gap-4">
              <a
                href="#start"
                className="transition hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
              >
                Nach oben
              </a>
              <a
                href="#impressum"
                className="transition hover:text-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagoon-400/70"
              >
                Rechtliches
              </a>
            </div>
          </div>
        </footer>
      </main>

      <ProfileModal profile={activeProfile} onClose={closeProfile} />
    </div>
  );
}
