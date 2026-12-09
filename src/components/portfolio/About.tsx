import { useState } from "react";
import { motion } from "motion/react";
import {
  GraduationCap,
  Brain,
  Smartphone,
  Database,
  Workflow,
  CalendarDays,
  MapPin,
  Trophy,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const moods = [
  { emote: "☕", label: "Deep Work", note: "Fueled by filter coffee & clean APIs." },
  { emote: "🧠", label: "AI Agents", note: "Tinkering with LangGraph & RAG retrieval." },
  { emote: "⚡", label: "Shipping", note: "Turning rough prototypes into real products." },
  { emote: "🎧", label: "Late Night", note: "Lo-fi beats & refactoring backend services." },
];

const pillars = [
  {
    num: "01",
    Icon: Brain,
    title: "AI + Machine Learning",
    desc: "Experienced in building AI-powered applications using LLMs, RAG systems, LangChain, vector databases, and modern machine learning workflows.",
  },
  {
    num: "02",
    Icon: Workflow,
    title: "Full Stack Development",
    desc: "Skilled in developing scalable full-stack applications using React, Next.js, Node.js, FastAPI, PostgreSQL, and modern backend architectures.",
  },
  {
    num: "03",
    Icon: Smartphone,
    title: "Android App Development",
    desc: "Developed cross-platform and Android applications with modern UI, cloud integration, authentication systems, and real-time features.",
  },
  {
    num: "04",
    Icon: Database,
    title: "Backend & Databases",
    desc: "Hands-on experience with PostgreSQL, ChromaDB, Firebase, REST APIs, authentication systems, and scalable backend services.",
  },
];

export function About() {
  const [moodIdx, setMoodIdx] = useState(0);
  const activeMood = moods[moodIdx];

  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="A builder, a learner, a"
          emphasis="shipper."
          subtitle="Engineering at the intersection of intelligence and craft."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Academic & Personal Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55 }}
            className="editorial-card flex flex-col justify-between rounded-3xl p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#141413]/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f1ec] text-[#141413]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#141413]">
                      NITK Surathkal
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#57554e]">
                      Academic Dossier
                    </p>
                  </div>
                </div>
                <span className="font-hand text-xl font-bold text-[#e85d2f] -rotate-3">
                  class of '26
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  { icon: GraduationCap, text: "B.Tech in Electrical & Electronics Engineering" },
                  { icon: CalendarDays, text: "2022 – 2026" },
                  { icon: MapPin, text: "Surathkal, Karnataka" },
                  { icon: Trophy, text: "NIRF Rank - 17" },
                ].map((detail, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 rounded-xl bg-[#faf9f5] px-3.5 py-2.5 text-sm font-medium text-[#141413]"
                  >
                    <detail.icon className="h-4 w-4 shrink-0 text-[#2563eb]" />
                    <span>{detail.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Desk Vibe Selector */}
            <div className="mt-7 rounded-2xl border border-dashed border-[#141413]/15 bg-[#faf9f5] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#57554e]">
                  Current Desk Mode
                </span>
                <div className="flex gap-1.5">
                  {moods.map((m, idx) => (
                    <button
                      key={m.label}
                      onClick={() => setMoodIdx(idx)}
                      data-cursor-hover
                      title={m.label}
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-sm transition-all ${
                        moodIdx === idx
                          ? "bg-[#141413] scale-110 shadow-sm"
                          : "bg-white hover:bg-[#f3f1ec]"
                      }`}
                    >
                      {m.emote}
                    </button>
                  ))}
                </div>
              </div>
              <p className="font-hand mt-2.5 text-xl text-[#141413]">
                {activeMood.emote} “{activeMood.note}”
              </p>
            </div>
          </motion.div>

          {/* 4 Craft Pillars */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                data-cursor-hover
                className="editorial-card group flex flex-col justify-between rounded-3xl p-6 transition-all hover:border-[#141413]/25"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f1ec] text-[#141413] transition-colors group-hover:bg-[#141413] group-hover:text-[#faf9f5]">
                      <p.Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#57554e]/70">
                      {p.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141413]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57554e]">
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
