import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, GraduationCap, Bot } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const timeline = [
  {
    period: "July 2026 — Present",
    role: "Sr. AI Engineer",
    org: "Tech Mahindra",
    note: "building AI agents!",
    Icon: Bot,
    desc: "Building AI agent systems at Tech Mahindra—architecting multi-agent workflows, LLM orchestration, retrieval pipelines, and production-grade intelligent automation.",
  },
  {
    period: "May 2025 — July 2025",
    role: "Software Engineering Intern",
    org: "Tech Mahindra",
    note: "shipped for 48+ teams!",
    Icon: Briefcase,
    desc: "Developed a full-stack onboarding and offboarding management system used by 48+ application teams using React.js, Node.js, Express.js, and PostgreSQL with secure RBAC-based workflows.",
  },
  {
    period: "2022 — 2026",
    role: "B.Tech in Electrical & Electronics Engineering",
    org: "NITK Surathkal",
    note: "where it all started",
    Icon: GraduationCap,
    desc: "Focused on software engineering, machine learning, backend systems, AI infrastructure, and modern application development while actively building real-world technical projects.",
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="A timeline of"
          emphasis="momentum."
          subtitle="Milestones across industry engineering and academic foundations."
        />
        <div ref={containerRef} className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-[#141413]/12 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-4 top-0 bottom-0 w-[2px] origin-top bg-[#e85d2f] md:left-1/2 md:-translate-x-1/2"
          />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative mb-12 flex md:items-center md:gap-8 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="absolute left-4 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#faf9f5] bg-[#141413] text-[#faf9f5] shadow-md md:left-1/2">
                <item.Icon className="h-3.5 w-3.5" />
              </div>

              <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="editorial-card rounded-3xl p-6 transition-colors hover:border-[#141413]/25"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563eb]">
                      {item.period}
                    </span>
                    <span className="font-hand text-lg font-semibold text-[#e85d2f] -rotate-2">
                      {item.note}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#141413]">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 text-sm font-semibold text-[#57554e]">
                    {item.org}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#57554e]">
                    {item.desc}
                  </p>
                </motion.div>
              </div>
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
