"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, MoveDown } from "lucide-react";
import { profile, metrics } from "@/lib/data";
import { Counter } from "@/components/ui/counter";
import { Marquee } from "@/components/ui/marquee";
import { SceneCanvas } from "@/components/three/scene-canvas";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative min-h-[760px] border-b border-ink/10 bg-gradient-to-br from-[#e5efe2] via-[#f8f7ee] to-[#eee3bd] pt-28 sm:min-h-[820px]">
        <SceneCanvas className="absolute inset-0 z-0" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(245,244,236,0.96)_0%,rgba(245,244,236,0.82)_38%,rgba(245,244,236,0.2)_72%,rgba(245,244,236,0.42)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-56 bg-gradient-to-t from-cream via-cream/75 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-[1] dotted opacity-[0.08]" />

        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-6xl items-center px-5 sm:px-6">
          <div className="w-full">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-cream-card/80 px-4 py-2 text-xs font-semibold shadow-soft backdrop-blur-md"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-coral opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral-deep" />
                </span>
                {profile.status}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mt-7 whitespace-nowrap font-display text-[3rem] uppercase leading-[0.9] tracking-[-0.035em] text-ink drop-shadow-[0_4px_20px_rgba(245,244,236,0.9)] min-[380px]:text-[3.4rem] sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl"
              >
                <span>Aashi</span>
                <span className="mx-[0.16em] align-[0.12em] text-[0.42em] text-blush-deep">◆</span>
                <span className="bg-gradient-to-r from-coral-deep via-coral to-blush-deep bg-clip-text text-transparent">
                  Sharma
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-7 max-w-lg text-base font-medium leading-relaxed text-ink-soft sm:text-lg"
              >
                {profile.headline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a href="#projects" className="pill-coral group">
                  View My Work
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href="#contact" className="pill-ghost backdrop-blur-md">
                  Get in touch
                </a>
                <div className="flex items-center gap-1.5">
                  {[
                    { icon: Github, href: profile.links.github, label: "GitHub" },
                    { icon: Linkedin, href: profile.links.linkedin, label: "LinkedIn" },
                    { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noreferrer"
                      className="arrow-circle bg-cream-card/70 backdrop-blur-md hover:bg-ink hover:text-cream"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative z-10 mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-3 px-5 sm:grid-cols-4 sm:gap-4 sm:px-6"
        >
          {metrics.map((metric) => (
            <div key={metric.label} className="card-brut bg-cream-card/75 p-4 shadow-soft backdrop-blur-md sm:p-5">
              <div className="font-display text-3xl text-ink sm:text-4xl">
                <Counter value={metric.value} suffix={metric.suffix} />
              </div>
              <div className="mt-1 text-xs font-semibold leading-snug text-ink-muted">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="-rotate-1">
        <Marquee
          variant="ink"
          items={[
            "Data Science", "Generative AI", "LLMs & RAG", "Machine Learning",
            "NLP", "Causal Inference", "Data Engineering", "Analytics",
          ]}
        />
      </motion.div>

      <div className="mx-auto mt-10 flex max-w-6xl items-center gap-2 px-6 text-xs font-semibold text-ink-muted">
        <MoveDown size={14} className="animate-float" /> Scroll to explore
      </div>
    </section>
  );
}
