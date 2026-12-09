import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SectionHeading } from "./SectionHeading";
import { studio, useStudio } from "@/components/studio/studioStore";

type Category = "All" | "AI & ML" | "Frontend" | "Backend & Mobile" | "Infra";

export const skills: { name: string; icon: string; cat: Exclude<Category, "All">; accent: string }[] = [
  { name: "Python", icon: "🐍", cat: "AI & ML", accent: "#2563eb" },
  { name: "LangChain", icon: "🦜", cat: "AI & ML", accent: "#15803d" },
  { name: "LangGraph", icon: "🕸️", cat: "AI & ML", accent: "#7c3aed" },
  { name: "TensorFlow", icon: "🧠", cat: "AI & ML", accent: "#d95d39" },
  { name: "OpenCV", icon: "👁️", cat: "AI & ML", accent: "#4f46e5" },
  { name: "ChromaDB", icon: "🧬", cat: "AI & ML", accent: "#0891b2" },
  { name: "FAISS", icon: "🔍", cat: "AI & ML", accent: "#0f766e" },
  { name: "React", icon: "⚛️", cat: "Frontend", accent: "#0284c7" },
  { name: "Next.js", icon: "▲", cat: "Frontend", accent: "#141413" },
  { name: "JavaScript", icon: "JS", cat: "Frontend", accent: "#ca8a04" },
  { name: "Tailwind", icon: "🌊", cat: "Frontend", accent: "#0ea5e9" },
  { name: "Java", icon: "☕", cat: "Backend & Mobile", accent: "#ea580c" },
  { name: "Flutter", icon: "📱", cat: "Backend & Mobile", accent: "#0284c7" },
  { name: "FastAPI", icon: "⚡", cat: "Backend & Mobile", accent: "#059669" },
  { name: "Node.js", icon: "⬢", cat: "Backend & Mobile", accent: "#16a34a" },
  { name: "Express", icon: "EX", cat: "Backend & Mobile", accent: "#334155" },
  { name: "PostgreSQL", icon: "🐘", cat: "Infra", accent: "#1d4ed8" },
  { name: "Firebase", icon: "🔥", cat: "Infra", accent: "#d97706" },
  { name: "Docker", icon: "🐳", cat: "Infra", accent: "#2563eb" },
  { name: "GitHub", icon: "🐙", cat: "Infra", accent: "#141413" },
];

const categories: Category[] = ["All", "AI & ML", "Frontend", "Backend & Mobile", "Infra"];

export function Skills() {
  const [filter, setFilterState] = useState<Category>("All");
  const hoveredSkill = useStudio((s) => s.hoveredSkill);
  const setFilter = (cat: Category) => {
    setFilterState(cat);
    // mirror the filter onto the 3D keyboard: matching keycaps rise, others depress
    studio.setSkillFilter(cat);
  };
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const ribbonX = useTransform(scrollYProgress, [0, 1], [60, -140]);

  const visibleSkills =
    filter === "All" ? skills : skills.filter((s) => s.cat === filter);

  return (
    <section ref={sectionRef} id="skills" className="relative px-6 py-28">
      <div className="studio-column">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end lg:flex-col lg:items-start xl:flex-row xl:items-end">
          <SectionHeading
            index="02"
            eyebrow="Tech Stack"
            title="Tools I build"
            emphasis="with."
            subtitle="Tactile keycaps for the languages, frameworks, and AI stacks I reach for daily."
          />

          {/* Category Filter Tabs */}
          <div className="mb-14 flex flex-wrap gap-1.5 rounded-2xl border border-[#141413]/10 bg-white p-1.5 shadow-sm self-start md:self-end lg:self-start xl:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                data-cursor-hover
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  filter === cat
                    ? "bg-[#141413] text-[#faf8f5]"
                    : "text-[#57554e] hover:text-[#141413]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive 3D Tactile Keycap Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4"
          style={{ perspective: 900 }}
        >
          {visibleSkills.map((s, idx) => (
            <motion.button
              layout
              key={s.name}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: (idx % 10) * 0.03 }}
              whileHover={{ y: -4, rotateX: 6 }}
              whileTap={{ y: 2, scale: 0.98 }}
              onMouseEnter={() => studio.setHoveredSkill(s.name)}
              onMouseLeave={() => studio.setHoveredSkill(null)}
              onFocus={() => studio.setHoveredSkill(s.name)}
              onBlur={() => studio.setHoveredSkill(null)}
              data-cursor-hover
              className={`keycap-3d group flex items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors hover:border-[#141413]/25 ${
                hoveredSkill === s.name ? "border-[#d95d39]/60 ring-2 ring-[#d95d39]/25" : ""
              }`}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-base font-bold shadow-xs transition-transform group-hover:scale-110"
                style={{ color: s.accent }}
              >
                {s.icon}
              </span>
              <div className="min-w-0">
                <div className="truncate font-display text-sm font-bold text-[#141413]">
                  {s.name}
                </div>
                <div className="truncate font-mono text-[10px] text-[#57554e]">
                  {s.cat}
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Scroll-linked kinetic typographic strip */}
        <div className="mt-14 overflow-hidden border-y border-[#141413]/10 py-3.5">
          <motion.div
            style={{ x: ribbonX }}
            className="flex w-max items-center gap-8 font-mono text-xs uppercase tracking-[0.22em] text-[#57554e]/75"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap">
                <span>AI Systems</span>
                <span className="text-[#d95d39]">✦</span>
                <span>Full-Stack Web</span>
                <span className="text-[#2563eb]">✦</span>
                <span>Android & Flutter</span>
                <span className="text-[#d95d39]">✦</span>
                <span>RAG Pipelines</span>
                <span className="text-[#2563eb]">✦</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
