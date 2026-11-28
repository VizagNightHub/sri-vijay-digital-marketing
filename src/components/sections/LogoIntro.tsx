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
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#17283b]"
        >
          {/* Ambient full-screen layer for desktop so there are zero hard edges */}
          <video
            src="/intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="hidden h-full w-full scale-125 object-cover opacity-55 blur-2xl sm:block"
          />

          {/* Main crisp 3D logo animation */}
          <motion.video
            src="/intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={() => setVisible(false)}
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative z-10 h-full w-full object-cover sm:h-full sm:w-auto sm:object-contain sm:[mask-image:radial-gradient(ellipse_at_center,black_65%,transparent_100%)]"
          />

          <button
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-6 z-20 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
