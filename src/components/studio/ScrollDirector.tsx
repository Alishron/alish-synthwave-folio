import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CHAPTERS, studio } from "./studioStore";

gsap.registerPlugin(ScrollTrigger);

/**
 * Converts page scroll into a continuous `chapterFloat` (0 → 6) anchored to the
 * real DOM sections, so the camera rig stays in sync with content no matter how
 * tall each section renders. Each chapter starts when its section's top crosses
 * the middle of the viewport. Scrolling forward, backward or jumping via anchor
 * links always yields the same value for the same scroll position.
 */
export function ScrollDirector() {
  useEffect(() => {
    let anchors: number[] = [];

    const measure = () => {
      const half = window.innerHeight * 0.5;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      anchors = CHAPTERS.map((c, i) => {
        if (i === 0) return 0;
        const el = document.getElementById(c.id);
        if (!el) return 0;
        const top = el.getBoundingClientRect().top + window.scrollY;
        return Math.min(maxScroll, Math.max(0, top - half));
      });
      anchors.push(maxScroll);
    };

    const pickProject = () => {
      const cards = document.querySelectorAll<HTMLElement>("[data-project-card]");
      if (!cards.length) return 0;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    };

    const update = (scrollY: number, progress: number) => {
      if (!anchors.length) measure();
      let float = 0;
      for (let i = 0; i < CHAPTERS.length; i++) {
        const a = anchors[i];
        const b = anchors[i + 1];
        if (scrollY >= a && (scrollY < b || i === CHAPTERS.length - 1)) {
          float = i + (b > a ? Math.min(1, (scrollY - a) / (b - a)) : 0);
          break;
        }
      }
      // Keep the final chapter strictly below 6 so it maps to index 5.
      float = Math.min(float, CHAPTERS.length - 0.0001);
      const project = Math.floor(float) === 4 ? pickProject() : studio.state.projectIndex;
      studio.setScroll(float, progress, project);
    };

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: "max",
      onRefresh: (self) => {
        measure();
        update(self.scroll(), self.progress);
      },
      onUpdate: (self) => update(self.scroll(), self.progress),
    });

    // Sections animate in and fonts load late; re-measure when layout settles.
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(document.body);
    measure();
    update(window.scrollY, trigger.progress);

    return () => {
      ro.disconnect();
      trigger.kill();
    };
  }, []);

  return null;
}

export function scrollToChapter(index: number) {
  const id = CHAPTERS[index]?.id;
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  const reduce = studio.state.reduceMotion;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
