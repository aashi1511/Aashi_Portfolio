"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/ui/marquee";
import { profile } from "@/lib/data";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "in/aashi-sharma", href: profile.links.linkedin },
  { icon: Github, label: "GitHub", value: "github.com/aashi1511", href: profile.links.github },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  const field = "w-full rounded-2xl border-2 border-ink bg-cream px-4 py-3 text-sm font-medium text-ink placeholder:text-ink-muted focus:outline-none focus:ring-4 focus:ring-coral/30";

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <span className="eyebrow"><span className="h-px w-8 bg-coral" />07 — Contact</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-display text-5xl uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl">
                Let&apos;s build
                <br />
                something <span className="text-coral">together.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
                I&apos;m actively seeking full-time roles in Data Science, AI/ML, GenAI,
                Analytics, and Data Engineering — open to opportunities across the U.S.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {channels.map((c, i) => (
                <Reveal key={c.label} delay={0.2 + i * 0.06}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 card-brut bg-cream-card p-4 transition-transform hover:-translate-y-1"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl border-2 border-ink bg-peach text-ink">
                      <c.icon size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink-muted">{c.label}</div>
                      <div className="truncate text-sm font-bold text-ink">{c.value}</div>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.5}>
              <p className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
                <MapPin size={14} /> {profile.location}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <form onSubmit={submit} className="card-brut bg-peach-soft p-6 shadow-brut-lg sm:p-8">
              <h3 className="font-display text-2xl uppercase text-ink">Get in touch</h3>
              <p className="mt-1 text-sm font-medium text-ink-soft">
                Tell me about the role or project — I&apos;ll reply within a day.
              </p>
              <div className="mt-6 space-y-3">
                <input
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                />
                <textarea
                  required
                  placeholder="Your message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${field} resize-none`}
                />
                <button type="submit" className="pill-coral w-full justify-center group">
                  Send message
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-10">
      <Marquee
        variant="coral"
        fast
        items={["Open to work", "Data Scientist", "AI / ML Engineer", "Let's talk", "GenAI", "Data Engineer"]}
      />
      <div className="bg-ink px-6 py-14 text-cream">
        <div className="mx-auto max-w-6xl">
          <a href="#top" className="block font-display text-[18vw] uppercase leading-[0.8] tracking-tighter text-cream sm:text-[14vw]">
            Aashi<span className="text-coral">.</span>
          </a>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-cream/15 pt-8 sm:flex-row sm:items-center">
            <p className="text-sm text-cream/60">
              © {new Date().getFullYear()} Aashi Sharma · Built with Next.js, Three.js & Framer Motion
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: profile.links.github },
                { icon: Linkedin, href: profile.links.linkedin },
                { icon: Mail, href: `mailto:${profile.email}` },
              ].map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center rounded-full border-2 border-cream/30 text-cream transition-colors hover:bg-coral hover:border-coral">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
