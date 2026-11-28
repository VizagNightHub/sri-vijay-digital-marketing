"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LogoIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
        >
          <motion.div
            initial={{ scale: 0.78, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative rounded-full p-2 shadow-2xl shadow-royal-600/15 ring-4 ring-royal-600/15">
              <img
                src="/logo.jpeg"
                alt="Sri Vijay Digital Marketing"
                className="h-40 w-40 rounded-full object-cover sm:h-48 sm:w-48"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-6 text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-royal-600">
                Strategy • Growth • Success
              </p>
              <div className="mx-auto mt-4 h-1 w-44 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 2.1, ease: "easeInOut" }}
                  className="h-full w-full bg-gradient-to-r from-royal-600 via-royal-500 to-growth-500"
                />
              </div>
            </motion.div>
          </motion.div>

          <button
            onClick={() => setVisible(false)}
            className="mt-10 text-xs font-medium text-slate-400 transition hover:text-royal-600"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
