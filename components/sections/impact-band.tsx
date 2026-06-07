"use client";

import { motion } from "framer-motion";

const items = [
  { big: "70%", small: "less manual effort via BART/NLP pipelines" },
  { big: "30%", small: "higher RAG answer accuracy" },
  { big: "100K+", small: "nonprofit records processed at scale" },
  { big: "50+", small: "students mentored in AI & ML" },
];

export function ImpactBand() {
  return (
    <section className="relative px-6 py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-2 border-ink bg-blush-soft shadow-brut-lg">
        <div className="border-b-2 border-ink bg-blush px-8 py-5">
          <h2 className="font-display text-3xl uppercase leading-none tracking-tight text-ink sm:text-4xl">
            Impact, by the numbers
          </h2>
        </div>
        <div className="grid grid-cols-2 divide-ink/15 sm:grid-cols-4 sm:divide-x">
          {items.map((it, i) => (
            <motion.div
              key={it.big}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="border-t-2 border-ink/15 p-7 sm:border-t-0"
            >
              <div className="font-display text-5xl text-coral sm:text-6xl">{it.big}</div>
              <p className="mt-2 text-sm font-semibold leading-snug text-ink-soft">{it.small}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
