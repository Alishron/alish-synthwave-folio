import { useState } from "react";
import { motion } from "motion/react";

export function Footer() {
  const [hiFives, setHiFives] = useState(0);

  return (
    <footer className="relative border-t border-[#141413]/10 bg-[#faf8f5] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-bold tracking-tight text-[#141413]">
            alish<span className="font-editorial italic text-base text-[#d95d39]">.dev</span>
          </span>
          <span className="font-hand text-lg text-[#57554e]">
            — handwritten & built with care
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setHiFives((n) => n + 1)}
          data-cursor-hover
          className="keycap-3d inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#141413]"
        >
          <span>🙌</span>
          <span>High-five</span>
          {hiFives > 0 && (
            <span className="rounded-full bg-[#d95d39] px-2 py-0.5 font-mono text-[10px] text-white">
              +{hiFives}
            </span>
          )}
        </motion.button>

        <p className="font-mono text-xs text-[#57554e]">
          © {new Date().getFullYear()} Alish Sahdev
        </p>
      </div>
    </footer>
  );
}
