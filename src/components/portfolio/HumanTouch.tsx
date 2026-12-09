import { motion } from "motion/react";

export function HandUnderline({
  className = "",
  color = "#e85d2f",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      className={`pointer-events-none w-full overflow-visible ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M3 13 C 55 4, 155 4, 217 11"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
      />
    </svg>
  );
}

export function HandArrow({
  className = "",
  color = "#57554e",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M6 12 C 26 6, 48 14, 68 34 M 58 35 L 70 36 L 67 24"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.85 }}
        transition={{ duration: 0.85, delay: 0.4, ease: "easeOut" }}
      />
    </svg>
  );
}

export function TapeStrip({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none h-6 w-20 bg-[#f0e9d2]/85 backdrop-blur-[1px] shadow-sm ${className}`}
      style={{
        borderLeft: "1px dashed rgba(20,20,19,0.12)",
        borderRight: "1px dashed rgba(20,20,19,0.12)",
      }}
    />
  );
}
