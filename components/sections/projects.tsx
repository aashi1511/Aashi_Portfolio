"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard } from "@/components/ui/tilt-card";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["All", "GenAI / LLM", "Data Science", "Data Engineering", "Analytics / BI", "Full Stack", "Security"] as const;

function FeaturedCard({ p, tone }: { p: Project; tone: string }) {
  const dark = tone.includes("text-white");
  return (
    <TiltCard className="h-full">
      <div className={cn("card-brut flex h-full flex-col p-7 shadow-brut", tone)}>
        <div className="flex items-start justify-between gap-2">
          <span className={cn("rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide", dark ? "border-white/40" : "border-ink/30")}>
            {p.category}
          </span>
          {p.metricChip && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-xs font-bold text-cream">
              <Sparkles size={12} /> {p.metricChip}
            </span>
          )}
        </div>
        <h3 className="mt-5 text-2xl font-bold leading-tight">{p.title}</h3>
        <p className="mt-1 text-xs font-semibold opacity-60">{p.period}</p>
        <p className={cn("mt-4 text-sm leading-relaxed", dark ? "text-white/90" : "text-ink-soft")}>{p.blurb}</p>
        <div className={cn("mt-auto pt-5", "flex items-start gap-2 text-sm font-semibold")}>
          <ArrowUpRight size={16} className="mt-0.5 shrink-0" />
          {p.impact}
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <span key={t} className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", dark ? "border-white/30" : "border-ink/20")}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}

function ProjectBar({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div layout className="overflow-hidden rounded-2xl border-2 border-ink bg-cream-card shadow-brut">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-peach-soft"
      >
        <span className="font-display text-2xl text-coral">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-ink sm:text-lg">{p.title}</h3>
          <p className="truncate text-xs font-semibold text-ink-muted">{p.category} · {p.period}</p>
        </div>
        {p.metricChip && (
          <span className="hidden shrink-0 rounded-full bg-blush px-3 py-1 text-xs font-bold text-ink sm:block">
            {p.metricChip}
          </span>
        )}
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="arrow-circle h-9 w-9 shrink-0">
          <Plus size={16} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="border-t-2 border-dashed border-ink/20 px-5 py-5 pl-[4.25rem]">
              <p className="text-sm leading-relaxed text-ink-soft">{p.blurb}</p>
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-coral/10 p-3 text-sm font-semibold text-coral-deep">
                <ArrowUpRight size={16} className="mt-0.5 shrink-0" /> {p.impact}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-ink/20 px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const featured = useMemo(() => projects.filter((p) => p.featured), []);
  const featuredTones = ["bg-coral text-white", "bg-blush-soft", "bg-peach-soft"];
  const rest = useMemo(() => projects.filter((p) => !p.featured), []);
  const filtered = useMemo(
    () => rest.filter((p) => active === "All" || p.category === active),
    [active, rest]
  );

  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="04 — Projects"
          title={"Work that\nmoves the metric"}
          description="From 100K-record LLM pipelines to causal-inference research and BI dashboards — selected projects with quantifiable outcomes."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <FeaturedCard p={p} tone={featuredTones[i % featuredTones.length]} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-wrap items-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={cn(
                  "rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold transition-all",
                  active === c ? "bg-ink text-cream" : "bg-transparent text-ink hover:bg-peach"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectBar p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
