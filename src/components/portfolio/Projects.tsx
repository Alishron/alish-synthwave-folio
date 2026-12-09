import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from "motion/react";
import { useRef } from "react";
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Activity,
  ScanBarcode,
  FileText,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { StickerBadge } from "./StickerBadge";

type Project = {
  num: string;
  title: string;
  tagline: string;
  desc: string;
  stack: string[];
  featured?: boolean;
  github: string;
  live?: string;
  preview: React.ReactNode;
};

const projects: Project[] = [
  {
    num: "01",
    featured: true,
    title: "AI Elder Care Guardian",
    tagline: "Vision + LLM Safety Companion",
    desc: "AI-powered elder monitoring system with real-time fall detection, anomaly tracking, emergency alerts, and conversational caregiving assistance using computer vision and LLM workflows.",
    stack: [
      "LangChain",
      "LangGraph",
      "Amazon Nova Lite (reasoning)",
      "ChromaDB",
      "Python",
      "FastAPI",
    ],
    github: "https://github.com/Alishron/AI_ELDER_CARE",
    preview: (
      <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-[#141413]/10 bg-[#faf8f5] p-5 shadow-inner">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[11px] font-semibold text-[#141413]">
              GUARDIAN_VISION_NODE
            </span>
          </div>
          <StickerBadge emote="🤖" label="Featured Build" rotate={2} tone="warm" />
        </div>

        <div className="my-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#141413]/10 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#57554e]">
              <Activity className="h-3.5 w-3.5 text-emerald-600" />
              <span>POSTURE</span>
            </div>
            <div className="mt-1 font-display text-lg font-bold text-[#141413]">
              Normal · 99.4%
            </div>
          </div>
          <div className="rounded-xl border border-[#141413]/10 bg-white p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#57554e]">
              <Sparkles className="h-3.5 w-3.5 text-[#2563eb]" />
              <span>LANGGRAPH</span>
            </div>
            <div className="mt-1 font-display text-lg font-bold text-[#2563eb]">
              Agent Ready
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white px-3.5 py-2.5 font-mono text-[11px] text-[#57554e] border border-[#141413]/8">
          <span className="text-[#d95d39] font-semibold">nova-lite ›</span>{" "}
          “No anomalies detected in living room feed. Evening check-in scheduled.”
        </div>
      </div>
    ),
  },
  {
    num: "02",
    title: "Smart Inventory & Expiry Tracker",
    tagline: "Flutter + Firebase Inventory Management App",
    desc: "Developed a smart inventory management mobile application using Flutter and Firebase, enabling users to organize items by categories, track expiry dates, scan barcodes using Google ML Kit, and receive intelligent expiry notifications.",
    stack: [
      "Flutter",
      "Firebase",
      "Dart",
      "Google ML Kit",
      "Firestore",
      "Notifications",
    ],
    github: "https://github.com/Alishron/smart-inventory-expiry-tracker",
    preview: (
      <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-[#141413]/10 bg-[#f3f1ec] p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57554e]">
            ML Kit Barcode Sync
          </span>
          <ScanBarcode className="h-4 w-4 text-[#141413]" />
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs shadow-xs">
            <span className="font-semibold text-[#141413]">🥛 Organic Milk</span>
            <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
              2d left
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs shadow-xs">
            <span className="font-semibold text-[#141413]">🥑 Avocados</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
              Fresh · 5d
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    num: "03",
    title: "PDF Conversational AI",
    tagline: "RAG-based Document Question Answering",
    desc: "Built an intelligent PDF-based conversational AI system that allows users to upload documents and interact with them using natural language queries. Implemented semantic search with FAISS vector indexing and Google Generative AI embeddings.",
    stack: [
      "FastAPI",
      "React.js",
      "SQLite",
      "FAISS",
      "Google Gemini",
      "Python",
    ],
    github: "https://github.com/Alishron/full_stack_RAG_BOT",
    preview: (
      <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-[#141413]/10 bg-[#f3f1ec] p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#57554e]">
            FAISS Vector Index
          </span>
          <FileText className="h-4 w-4 text-[#2563eb]" />
        </div>
        <div className="mt-3 space-y-2 text-xs">
          <div className="ml-auto w-fit rounded-xl bg-[#141413] px-3 py-1.5 text-[#faf8f5]">
            Summarize key findings?
          </div>
          <div className="rounded-xl bg-white px-3 py-2 text-[#141413] shadow-xs">
            <span className="font-mono text-[10px] text-[#2563eb]">[4 chunks matched]</span>{" "}
            Revenue grew 34% YoY driven by automation...
          </div>
        </div>
      </div>
    ),
  },
];

function ProjectCard({ project, idx }: { project: Project; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useSpring(useTransform(my, [-140, 140], [5, -5]), {
    stiffness: 160,
    damping: 22,
  });
  const ry = useSpring(useTransform(mx, [-140, 140], [-5, 5]), {
    stiffness: 160,
    damping: 22,
  });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{
        rotateX: rx,
        rotateY: ry,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      data-cursor-hover
      data-project-card
      className={`editorial-card group relative overflow-hidden rounded-3xl p-6 sm:p-8 transition-all hover:border-[#141413]/25 ${
        project.featured
          ? "md:col-span-2 grid gap-8 md:grid-cols-12 md:items-center"
          : "flex flex-col"
      }`}
    >
      {/* Interactive UI Preview Frame */}
      <div
        className={project.featured ? "md:col-span-6 h-full" : "mb-6 h-44"}
        style={{ transform: "translateZ(24px)" }}
      >
        {project.preview}
      </div>

      {/* Content */}
      <div className={project.featured ? "md:col-span-6 flex flex-col" : "flex flex-1 flex-col"}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563eb]">
            {project.num} · {project.tagline}
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#57554e] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </div>

        <h3 className="mt-2 font-display text-2xl font-bold text-[#141413]">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#57554e]">
          {project.desc}
        </p>

        {/* Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[#141413]/10 bg-[#faf8f5] px-2.5 py-1 text-[11px] font-medium text-[#141413]"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#faf8f5] transition-colors hover:bg-[#d95d39]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>View Repository</span>
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="keycap-3d inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#141413]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="studio-column">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="Things I have"
          emphasis="built."
          subtitle="A collection of AI systems, full-stack products, intelligent workflows, and modern engineering projects."
        />

        <div
          className="grid gap-6 md:grid-cols-2"
          style={{ perspective: 1200 }}
        >
          {projects.map((p, idx) => (
            <ProjectCard key={p.title} project={p} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
