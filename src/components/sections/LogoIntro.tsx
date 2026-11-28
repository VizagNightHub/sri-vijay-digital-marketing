"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LogoIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fallbackTimer = setTimeout(() => {
      setVisible(false);
    }, 4200);
    return () => clearTimeout(fallbackTimer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06142e]"
        >
          <video
            src="/intro.mp4"
            poster="/logo.jpeg"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => setVisible(false)}
            onError={() => setVisible(false)}
            className="h-full w-full max-w-md object-contain sm:max-w-lg"
          />

          <button
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-6 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
