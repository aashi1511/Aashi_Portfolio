"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function LoadingCurtain() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let minimumTimer = 0;
    let fallbackTimer = 0;
    let ready = document.readyState === "complete";

    const finish = () => {
      ready = true;
    };

    const reveal = () => {
      if (ready) setVisible(false);
      else minimumTimer = window.setTimeout(reveal, 80);
    };

    window.addEventListener("load", finish, { once: true });
    document.fonts?.ready.then(finish).catch(finish);
    minimumTimer = window.setTimeout(reveal, reduceMotion ? 100 : 650);
    fallbackTimer = window.setTimeout(() => setVisible(false), 2200);

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(minimumTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-curtain"
          aria-hidden
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink text-cream"
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.18, delay: reduceMotion ? 0 : 0.55 }}
        >
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 origin-left bg-ink"
            exit={{ x: "-101%" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.75, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 origin-right bg-ink"
            exit={{ x: "101%" }}
            transition={{ duration: reduceMotion ? 0.01 : 0.75, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.35 }}
          >
            <span className="font-display text-5xl uppercase tracking-tight">
              Aashi<span className="text-coral">.</span>
            </span>
            <span className="mt-4 h-px w-28 overflow-hidden bg-cream/20">
              <motion.span
                className="block h-full origin-left bg-coral"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.65, ease: "easeOut" }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
