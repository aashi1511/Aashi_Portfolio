"use client";

import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <SectionHeader
            eyebrow="06 — Certifications"
            title={"Credentials\n& learning"}
            description="Focused credentials spanning foundational cloud AI and clear, confident technical communication."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={(i % 2) * 0.08}>
                <div className="flex h-full items-start gap-3 card-brut bg-cream-card p-4">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-coral/30 bg-coral text-white"
                  >
                    <BadgeCheck size={18} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-ink">{c.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-ink-muted">{c.issuer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
