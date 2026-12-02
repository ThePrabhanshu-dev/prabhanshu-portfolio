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
          className="paper-grain fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[var(--paper)]"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 0.6 }}
            className="paper-frame relative mb-7 grid h-20 w-20 place-items-center"
          >
            <span className="relative font-display text-2xl font-extrabold text-[var(--forest)]">
              PS
            </span>
          </motion.div>

          <div className="h-[3px] w-52 overflow-hidden rounded-full bg-[var(--rule)]">
            <motion.div
              className="h-full rounded-full bg-[var(--forest)]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.25, ease: "easeInOut" }}
            />
          </div>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--ink-muted)]">
            Loading Portfolio
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Preloader;