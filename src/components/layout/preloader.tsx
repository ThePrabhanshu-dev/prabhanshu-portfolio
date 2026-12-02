"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#05070f]"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative mb-7 grid h-20 w-20 place-items-center"
          >
            <span className="absolute inset-0 rounded-2xl bg-[linear-gradient(135deg,#3b82f6,#8b5cf6,#22d3ee)] opacity-70 blur-[2px]" />
            <span className="absolute inset-[3px] rounded-[14px] bg-[#05070f]" />
            <span className="relative font-display text-2xl font-bold text-white">
              PS
            </span>
          </motion.div>

          <div className="h-[3px] w-52 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-[linear-gradient(90deg,#3b82f6,#8b5cf6,#22d3ee)]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.25, ease: "easeInOut" }}
            />
          </div>

          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.35em] text-slate-500">
            Loading Portfolio
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Preloader;
