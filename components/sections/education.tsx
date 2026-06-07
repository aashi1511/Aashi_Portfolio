"use client";

import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard } from "@/components/ui/tilt-card";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="02 — Education" title={"Academic\nfoundation"} />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.1}>
              <TiltCard intensity={6} className="h-full">
                <div className={`card-brut h-full p-7 shadow-brut ${i === 0 ? "bg-peach-soft" : "bg-cream-card"}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink bg-cream text-ink">
                      <GraduationCap size={22} />
                    </span>
                    <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-cream">
                      GPA {e.gpa}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-ink">{e.school}</h3>
                  <p className="mt-1 text-sm font-semibold text-coral-deep">{e.degree}</p>
                  <p className="mt-1 text-xs font-semibold text-ink-muted">
                    {e.dates} · {e.location}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {e.coursework.map((c) => (
                      <span key={c} className="rounded-full border border-ink/20 bg-cream/60 px-2.5 py-1 text-xs font-medium text-ink-soft">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
