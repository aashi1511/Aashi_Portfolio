"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TiltCard } from "@/components/ui/tilt-card";
import { profile } from "@/lib/data";
import { assetPath } from "@/lib/site";
import { Brain, Database, LineChart, Sparkles } from "lucide-react";

const pillars = [
  { icon: Sparkles, title: "Generative AI & LLMs", body: "RAG systems, BART/LLaMA pipelines, prompt engineering, AI agents.", bg: "bg-blush-soft" },
  { icon: Brain, title: "Machine Learning", body: "Predictive modeling, causal inference, NLP, anomaly detection.", bg: "bg-peach-soft" },
  { icon: Database, title: "Data Engineering", body: "ETL/ELT, distributed HPC pipelines, validation, data modeling.", bg: "bg-cream-card" },
  { icon: LineChart, title: "Analytics & BI", body: "Power BI, dashboards, stakeholder-ready storytelling.", bg: "bg-peach-soft" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="01 — About"
          title={"Turning complex\ndata into trusted decisions"}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          {/* Portrait card */}
          <Reveal>
            <TiltCard className="relative">
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-cream-card p-2 shadow-brut-lg">
                <Image
                  src={assetPath("/images/aashi-portrait.jpg")}
                  alt="Aashi Sharma"
                  width={560}
                  height={680}
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="h-auto w-full rounded-[1.6rem] object-cover"
                />
              </div>
              <div className="absolute -right-3 top-6 rotate-[6deg] rounded-2xl border-2 border-ink bg-blush px-4 py-2 text-sm font-bold text-ink shadow-brut">
                GPA 3.71 / 4.0
              </div>
              <div className="absolute -bottom-4 left-6 rounded-full border border-coral/30 bg-ink px-5 py-2.5 text-sm font-bold text-cream shadow-soft backdrop-blur-md">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-blush" />
                1+ Years Experience
              </div>
            </TiltCard>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-ink-soft">{profile.longBio}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Recently completed my M.S. in Data Science at Indiana University Bloomington.
                I&apos;ve worked across nonprofit analytics, education technology, healthcare,
                and AI automation — and I love building systems that are both rigorous and
                genuinely useful.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className={`card-brut h-full p-5 ${p.bg}`}>
                    <span className="grid h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-cream text-ink">
                      <p.icon size={18} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
