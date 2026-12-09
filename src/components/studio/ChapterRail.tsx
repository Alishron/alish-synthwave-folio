import { motion } from "motion/react";
import { ArrowUp, Pause, Play } from "lucide-react";
import { CHAPTERS, studio, useStudio } from "./studioStore";
import { scrollToChapter } from "./ScrollDirector";

/** Minimal chapter indicator on the right edge. */
export function ChapterRail() {
  const active = useStudio((s) => s.chapter);

  return (
    <nav
      aria-label="Chapters"
      className="pointer-events-none fixed right-5 top-1/2 z-50 hidden -translate-y-1/2 md:block"
    >
      <ol className="flex flex-col items-end gap-3.5">
        {CHAPTERS.map((c, i) => {
          const isActive = i === active;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => scrollToChapter(i)}
                aria-label={`Go to chapter ${i + 1}: ${c.label}`}
                aria-current={isActive ? "step" : undefined}
                data-cursor-hover
                className="group pointer-events-auto flex items-center gap-2.5 rounded-full py-0.5 pl-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d39]"
              >
                <span
                  className={`hidden font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 sm:inline ${
                    isActive
                      ? "translate-x-0 rounded-full bg-[#faf8f5]/90 px-2 py-0.5 text-[#141413] opacity-100 shadow-sm"
                      : "translate-x-1 rounded-full bg-[#faf8f5]/90 px-2 py-0.5 text-[#57554e] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  }`}
                >
                  <span className="text-[#d95d39]">{c.short}</span> {c.label}
                </span>
                <span className="relative flex h-3 w-3 items-center justify-center">
                  <motion.span
                    layout
                    className={`block rounded-full transition-colors ${
                      isActive
                        ? "h-3 w-3 bg-[#d95d39] shadow-[0_0_0_4px_rgba(217,93,57,0.16)]"
                        : "h-1.5 w-1.5 bg-[#141413]/30 group-hover:bg-[#141413]/70"
                    }`}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Accessibility toggle: freezes the camera on a static wide shot and stops idle animation. */
export function MotionToggle() {
  const reduce = useStudio((s) => s.reduceMotion);
  const chapter = useStudio((s) => s.chapter);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={reduce}
        onClick={() => studio.setReduceMotion(!reduce)}
        data-cursor-hover
        className="glass-strong inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-[#141413] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d95d39]"
      >
        {reduce ? (
          <Play className="h-3.5 w-3.5 text-[#d95d39]" />
        ) : (
          <Pause className="h-3.5 w-3.5" />
        )}
        <span className="font-mono text-[11px] tracking-wide">
          {reduce ? "Static view · on" : "Reduce motion"}
        </span>
      </button>
      {chapter > 0 && (
        <button
          type="button"
          onClick={() => scrollToChapter(0)}
          aria-label="Back to top"
          data-cursor-hover
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141413] text-[#faf8f5] shadow-md transition-colors hover:bg-[#d95d39]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
