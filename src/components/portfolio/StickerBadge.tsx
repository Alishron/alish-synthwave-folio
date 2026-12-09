import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const burstEmotes = ["✨", "🚀", "☕", "⚡", "💻", "🔥", "✌️"];

export function StickerBadge({
  emote,
  label,
  rotate = -3,
  tone = "warm",
  className = "",
  interactive = false,
}: {
  emote: string;
  label: string;
  rotate?: number;
  tone?: "blue" | "violet" | "emerald" | "amber" | "rose" | "slate" | "warm";
  className?: string;
  interactive?: boolean;
}) {
  const [bursts, setBursts] = useState<{ id: number; emoji: string; x: number }[]>([]);

  const toneStyles: Record<string, string> = {
    warm: "bg-[#fff7ed] text-[#9a3412]",
    blue: "bg-[#eff6ff] text-[#1d4ed8]",
    violet: "bg-[#f5f3ff] text-[#6d28d9]",
    emerald: "bg-[#ecfdf5] text-[#047857]",
    amber: "bg-[#fefce8] text-[#a16207]",
    rose: "bg-[#fff1f2] text-[#be123c]",
    slate: "bg-[#f3f1ec] text-[#141413]",
  };

  const triggerBurst = () => {
    if (!interactive) return;
    const now = Date.now();
    const newBursts = Array.from({ length: 5 }, (_, i) => ({
      id: now + i,
      emoji: burstEmotes[(now + i) % burstEmotes.length],
      x: (i - 2) * 20 + (Math.random() * 10 - 5),
    }));
    setBursts((prev) => [...prev, ...newBursts]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => !newBursts.some((nb) => nb.id === b.id)));
    }, 900);
  };

  return (
    <motion.div
      onClick={triggerBurst}
      initial={{ rotate }}
      whileHover={{
        scale: 1.07,
        rotate: rotate > 0 ? rotate + 3 : rotate - 3,
        y: -3,
      }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      data-cursor-hover
      className={`vinyl-sticker relative inline-flex select-none items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-tight ${
        toneStyles[tone]
      } ${interactive ? "cursor-pointer" : "cursor-default"} ${className}`}
    >
      <span className="text-sm leading-none">{emote}</span>
      <span>{label}</span>

      <AnimatePresence>
        {bursts.map((b) => (
          <motion.span
            key={b.id}
            initial={{ opacity: 1, y: 0, x: 0, scale: 0.7 }}
            animate={{ opacity: 0, y: -52, x: b.x, scale: 1.25, rotate: b.x }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="pointer-events-none absolute -top-2 left-1/2 text-base"
          >
            {b.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
