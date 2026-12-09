import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import heroChar from "@/assets/hero-character.png";
import { studio } from "@/components/studio/studioStore";
import { StickerBadge } from "./StickerBadge";
import { HandArrow, HandUnderline, TapeStrip } from "./HumanTouch";

const roles = [
  "AI & ML Engineer",
  "Full Stack Developer",
  "Web Developer",
  "Android App Developer",
  "Backend Systems Builder",
];

function Typewriter() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[i % roles.length];
    const speed = del ? 36 : 74;
    const timer = setTimeout(() => {
      if (!del) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDel(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setI((v) => v + 1);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, del, i]);

  return (
    <span className="font-mono text-sm">
      <span className="select-none text-[#57554e]/60">~/alish $ </span>
      <span className="font-semibold text-[#2563eb]">{text}</span>
      <span className="ml-0.5 inline-block h-[1.1em] w-[7px] animate-pulse bg-[#d95d39] align-middle" />
    </span>
  );
}

function use3DTilt() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [11, -11]), {
    stiffness: 150,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-11, 11]), {
    stiffness: 150,
    damping: 22,
  });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return { rotateX, rotateY, onMouseMove, onMouseLeave };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const tilt = use3DTilt();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen items-center px-6 pt-28 pb-20"
    >
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="studio-column grid w-full items-center gap-16"
      >
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10"
        >
          {/* Handwritten personal margin note */}
          <div className="mb-5 flex items-center gap-2">
            <span className="animate-wave text-xl">👋</span>
            <span className="font-hand text-2xl font-semibold text-[#57554e] -rotate-1">
              Hey! Welcome to my corner of the web
            </span>
            <HandArrow className="h-7 w-12 translate-y-2 text-[#d95d39]" color="#d95d39" />
          </div>

          {/* Editorial Headline */}
          <h1 className="font-display text-5xl font-bold leading-[1.06] tracking-tight text-[#141413] sm:text-6xl lg:text-[4.25rem]">
            <span>Hi, I'm </span>
            <span className="font-editorial relative inline-block font-normal italic text-[#141413] text-[1.12em]">
              Alish Sahdev
              <HandUnderline className="absolute -bottom-1 left-0 h-3" color="#d95d39" />
            </span>
          </h1>

          {/* Terminal Ticker */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-[#141413]/10 bg-white px-4 py-2.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <Typewriter />
          </div>

          {/* Bio Copy */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57554e] sm:text-[17px]">
            Passionate about building intelligent AI systems and modern digital experiences,
            I work across full-stack web development and Android apps to create scalable
            products that are both impactful and visually refined.
          </p>

          {/* Tactile Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ y: 1 }}
              data-cursor-hover
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#141413] px-6 py-3.5 text-sm font-semibold text-[#faf8f5] shadow-lg shadow-[#141413]/15 transition-colors hover:bg-[#d95d39]"
            >
              <span>Explore Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href="https://drive.google.com/file/d/1g8ulzbdCiD8o5RdS5Q9OUl0fku_gpuBh/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ y: 1 }}
              data-cursor-hover
              className="keycap-3d inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#141413] transition-colors hover:bg-white"
            >
              <Download className="h-4 w-4 text-[#2563eb]" />
              <span>Resume.pdf</span>
            </motion.a>
          </div>

          {/* Desk easter egg: the 3D mug is clickable; this button is the keyboard-friendly twin. */}
          <button
            type="button"
            onClick={() => studio.sip()}
            data-cursor-hover
            className="mt-6 hidden items-center gap-2 font-hand text-xl font-semibold text-[#57554e] transition-colors hover:text-[#d95d39] lg:inline-flex"
          >
            <span>☕</span>
            <span className="underline decoration-[#d95d39]/40 decoration-dashed underline-offset-4">
              psst, click the coffee mug on my desk
            </span>
            <span aria-hidden="true">→</span>
          </button>

          {/* Crisp Hairline Architectural Stats */}
          <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-b border-[#141413]/10 py-5">
            {[
              { value: "10+", label: "Shipped Projects" },
              { value: "1+ Yr", label: "Industry & R&D" },
              { value: "NITK '26", label: "Surathkal, IN" },
            ].map((s, idx) => (
              <div
                key={s.label}
                className={`px-3 first:pl-0 last:pr-0 ${
                  idx !== 2 ? "border-r border-[#141413]/10" : ""
                }`}
              >
                <div className="font-display text-2xl font-bold tracking-tight text-[#141413]">
                  {s.value}
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#57554e]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Polaroid badge for small screens; on desktop the 3D studio diorama takes this spot. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-[470px] items-center justify-center lg:hidden"
          style={{ perspective: "1200px" }}
          onMouseMove={tilt.onMouseMove}
          onMouseLeave={tilt.onMouseLeave}
        >
          <motion.div
            style={{
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative flex items-center justify-center"
          >
            {/* Physical Polaroid Card */}
            <div
              className="editorial-card relative w-[300px] rotate-2 rounded-2xl bg-white p-4 pb-6 sm:w-[340px]"
              style={{ transform: "translateZ(24px)" }}
            >
              {/* Masking Tape Strip */}
              <TapeStrip className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2" />

              {/* Portrait Well */}
              <div className="relative overflow-hidden rounded-xl bg-[#f3f1ec] pt-4">
                <div className="paper-grid absolute inset-0 opacity-40" />
                <img
                  src={heroChar}
                  alt="Alish Sahdev portrait"
                  width={360}
                  height={360}
                  className="relative z-10 mx-auto h-[290px] w-auto select-none object-contain sm:h-[320px]"
                  style={{
                    filter: "drop-shadow(0 16px 24px rgba(20, 20, 19, 0.16))",
                  }}
                />
              </div>

              {/* Handwritten Polaroid Caption */}
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="font-hand text-xl font-semibold text-[#141413]">
                  building AI things ✦
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#57554e]">
                  FIG. 01
                </span>
              </div>
            </div>

            {/* Tactile Die-Cut Vinyl Stickers floating in 3D space */}
            <div
              className="absolute -top-5 -left-2 sm:-left-6 z-20"
              style={{ transform: "translateZ(55px)" }}
            >
              <StickerBadge
                emote="☕"
                label="Chai & Code (click!)"
                rotate={-8}
                tone="warm"
                interactive
              />
            </div>

            <div
              className="absolute top-1/2 -right-2 sm:-right-8 z-20"
              style={{ transform: "translateZ(65px)" }}
            >
              <StickerBadge
                emote="🧠"
                label="LLM & RAG"
                rotate={6}
                tone="blue"
              />
            </div>

            <div
              className="absolute -bottom-5 -left-2 sm:-left-4 z-20"
              style={{ transform: "translateZ(60px)" }}
            >
              <StickerBadge
                emote="🚀"
                label="Ship Fast"
                rotate={-4}
                tone="emerald"
                interactive
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
