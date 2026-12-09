import { motion } from "motion/react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  emphasis,
  subtitle,
  align = "left",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  emphasis?: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-[#57554e] ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {index && <span className="font-semibold text-[#e85d2f]">{index}</span>}
        <span className="h-px w-5 bg-[#141413]/20" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-4xl font-bold tracking-tight text-[#141413] sm:text-5xl">
        {title}{" "}
        {emphasis && (
          <span className="font-editorial font-normal italic text-[#e85d2f] text-[1.08em]">
            {emphasis}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-base leading-relaxed text-[#57554e]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
