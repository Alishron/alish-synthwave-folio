import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 850);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#faf9f5]"
        >
          <div className="flex flex-col items-center gap-3">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#141413]"
            >
              <span>alish</span>
              <span className="font-editorial italic text-[#e85d2f] text-2xl">.dev</span>
            </motion.div>
            <div className="h-[2px] w-28 overflow-hidden rounded-full bg-[#141413]/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="h-full w-full bg-[#141413]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
