import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function BackgroundFX() {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.3 });
  const { scrollYProgress } = useScroll();
  const yOrb1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yOrb2 = useTransform(scrollYProgress, [0, 1], [0, -140]);

  useEffect(() => {
    const onMove = (e: MouseEvent) =>
      setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#faf9f5]">
      {/* Subtle architectural dot paper */}
      <div className="paper-grid absolute inset-0 opacity-65" />

      {/* Warm sunlight & studio sky ambient washes */}
      <motion.div
        style={{ y: yOrb1 }}
        className="absolute -top-48 -left-32 h-[540px] w-[540px] rounded-full opacity-60"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(232, 93, 47, 0.09), transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: yOrb2 }}
        className="absolute top-1/4 -right-40 h-[580px] w-[580px] rounded-full opacity-60"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(37, 99, 235, 0.09), transparent 70%)",
            filter: "blur(65px)",
          }}
        />
      </motion.div>

      {/* Subtle warm cursor spotlight */}
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{
          background: `radial-gradient(700px circle at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(20, 20, 19, 0.03), transparent 55%)`,
        }}
      />
    </div>
  );
}
