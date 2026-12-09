import { useSyncExternalStore } from "react";

/**
 * Tiny shared store that bridges the HTML scroll chapters and the persistent
 * 3D studio scene. High-frequency values (scroll progress) are read directly
 * from `studio.state` inside useFrame; React components subscribe only to the
 * low-frequency bits via `useStudio`.
 */

export type SkillCategory = "All" | "AI & ML" | "Frontend" | "Backend & Mobile" | "Infra";

export const CHAPTERS = [
  { id: "hero", label: "Hero", short: "01" },
  { id: "about", label: "Origin", short: "02" },
  { id: "skills", label: "Stack", short: "03" },
  { id: "experience", label: "Momentum", short: "04" },
  { id: "projects", label: "Work", short: "05" },
  { id: "programming", label: "Telemetry & Contact", short: "06" },
] as const;

export type TelemetryStats = {
  leetcodeSolved?: number;
  leetcodeEasy?: number;
  leetcodeMedium?: number;
  leetcodeHard?: number;
  githubRepos?: number;
  githubFollowers?: number;
};

type StudioState = {
  /** Continuous chapter position: 0 = start of hero, 5.x = inside final chapter. */
  chapterFloat: number;
  /** Whole-page scroll progress 0..1. */
  progress: number;
  /** Integer chapter index for UI. */
  chapter: number;
  /** Project currently featured on the desk monitor (0..2). */
  projectIndex: number;
  reduceMotion: boolean;
  skillFilter: SkillCategory;
  hoveredSkill: string | null;
  /** Incremented on every mug click; the scene plays a sip when it changes. */
  sipCount: number;
  telemetry: TelemetryStats;
};

const listeners = new Set<() => void>();

const prefersReduced =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const storedReduce =
  typeof window !== "undefined" ? window.localStorage.getItem("studio-reduce-motion") : null;

const state: StudioState = {
  chapterFloat: 0,
  progress: 0,
  chapter: 0,
  projectIndex: 0,
  reduceMotion: storedReduce === null ? !!prefersReduced : storedReduce === "1",
  skillFilter: "All",
  hoveredSkill: null,
  sipCount: 0,
  telemetry: {},
};

let snapshot = { ...state };

function emit() {
  snapshot = { ...state };
  listeners.forEach((l) => l());
}

export const studio = {
  state,
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return snapshot;
  },
  /** Called every scroll tick; only notifies React when discrete values change. */
  setScroll(chapterFloat: number, progress: number, projectIndex: number) {
    state.chapterFloat = chapterFloat;
    state.progress = progress;
    const chapter = Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(chapterFloat)));
    if (chapter !== state.chapter || projectIndex !== state.projectIndex) {
      state.chapter = chapter;
      state.projectIndex = projectIndex;
      emit();
    }
  },
  setReduceMotion(value: boolean) {
    state.reduceMotion = value;
    window.localStorage.setItem("studio-reduce-motion", value ? "1" : "0");
    document.documentElement.dataset.reduceMotion = value ? "true" : "false";
    emit();
  },
  setSkillFilter(value: SkillCategory) {
    state.skillFilter = value;
    emit();
  },
  setHoveredSkill(value: string | null) {
    if (state.hoveredSkill === value) return;
    state.hoveredSkill = value;
    emit();
  },
  sip() {
    state.sipCount += 1;
    emit();
  },
  setTelemetry(t: TelemetryStats) {
    state.telemetry = { ...state.telemetry, ...t };
    emit();
  },
};

if (typeof document !== "undefined") {
  document.documentElement.dataset.reduceMotion = state.reduceMotion ? "true" : "false";
}

export function useStudio<T>(selector: (s: StudioState) => T): T {
  return useSyncExternalStore(studio.subscribe, () => selector(studio.getSnapshot()));
}
