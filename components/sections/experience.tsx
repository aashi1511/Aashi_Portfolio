"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { experience } from "@/lib/data";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="03 — Experience"
          title={"A timeline\nof impact"}
          description="Roles across data science, AI research, engineering, and teaching — each with measurable outcomes."
        />

        <div ref={ref} className="relative mt-14 pl-9 sm:pl-12">
          <div className="absolute left-[9px] top-2 bottom-2 w-0.5 bg-ink/15 sm:left-[13px]" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-[9px] top-2 bottom-2 w-0.5 origin-top bg-coral sm:left-[13px]"
          />

          <div className="space-y-6">
            {experience.map((job, i) => (
              <Reveal key={job.role + job.dates} delay={i * 0.05}>
                <div className="relative">
                  <span className="absolute -left-9 top-6 grid h-5 w-5 place-items-center sm:-left-12">
                    <span
                      className={`h-4 w-4 rounded-full border-2 border-ink ${
                        job.current ? "bg-coral" : "bg-cream-card"
                      }`}
                    />
                  </span>

                  <div className="card-brut p-6 shadow-brut">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-ink">{job.dates}</span>
                      {job.current && (
                        <span className="rounded-full bg-coral px-3 py-1 text-[11px] font-bold uppercase text-white">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-ink sm:text-xl">{job.role}</h3>
                    <p className="text-sm font-semibold text-coral-deep">
                      {job.org} <span className="text-ink-muted">· {job.location}</span>
                    </p>

                    <ul className="mt-4 space-y-2">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <span key={t} className="rounded-full border border-ink/20 px-2.5 py-0.5 text-[11px] font-semibold text-ink-soft">
                          {t}
                        </span>
                      ))}
                    </div>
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
