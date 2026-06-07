"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard } from "@/components/ui/tilt-card";
import { skillGroups } from "@/lib/data";

const tones = [
  "bg-blush-soft",
  "bg-peach-soft",
  "bg-cream-card",
  "bg-coral text-white",
  "bg-cream-card",
  "bg-peach-soft",
  "bg-blush-soft",
  "bg-ink text-cream",
];

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="05 — Capabilities"
          title={"A full-stack\ndata toolkit"}
          description="From research-grade ML and Generative AI to production data engineering and BI."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => {
            const tone = tones[i % tones.length];
            const dark = tone.includes("text-white") || tone.includes("text-cream");
            return (
              <Reveal key={g.name} delay={(i % 4) * 0.08}>
                <TiltCard intensity={6} className="h-full">
                  <div className={`card-brut h-full p-6 shadow-brut ${tone}`}>
                    <span className="font-display text-2xl text-current opacity-30">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold">{g.name}</h3>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {g.skills.map((s) => (
                        <span
                          key={s}
                          className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                            dark ? "border-white/30" : "border-ink/20"
                          }`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
