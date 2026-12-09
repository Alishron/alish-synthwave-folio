import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";

const sections = [
  { id: "hero", label: "Intro", emote: "👋" },
  { id: "about", label: "About", emote: "☕" },
  { id: "skills", label: "Stack", emote: "⌨️" },
  { id: "experience", label: "Journey", emote: "📍" },
  { id: "projects", label: "Work", emote: "🛠️" },
  { id: "programming", label: "Stats", emote: "📊" },
  { id: "certifications", label: "Certs", emote: "🎓" },
  { id: "contact", label: "Contact", emote: "✉️" },
];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left bg-[#e85d2f]"
    />
  );
}

export function FloatingScrollHUD() {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState(sections[0]);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (latest) => {
      setPercent(Math.round(latest * 100));
      setVisible(latest > 0.07);
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const found = sections.find((s) => s.id === entry.target.id);
            if (found) setActiveSection(found);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const radius = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (percent / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
        >
          <div className="glass-strong flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs text-[#141413]">
            <span>{activeSection.emote}</span>
            <span className="font-mono text-[11px] font-medium tracking-wide">
              {activeSection.label}
            </span>
            <span className="h-3 w-px bg-[#141413]/15" />
            <div className="relative flex h-7 w-7 items-center justify-center">
              <svg className="h-7 w-7 -rotate-90" viewBox="0 0 32 32">
                <circle
                  cx="16"
                  cy="16"
                  r={radius}
                  fill="none"
                  stroke="rgba(20,20,19,0.1)"
                  strokeWidth="2"
                />
                <circle
                  cx="16"
                  cy="16"
                  r={radius}
                  fill="none"
                  stroke="#e85d2f"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                />
              </svg>
              <span className="absolute font-mono text-[8px] font-semibold">
                {percent}
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            data-cursor-hover
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141413] text-[#faf9f5] shadow-md transition-colors hover:bg-[#e85d2f]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
