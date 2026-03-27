"use client";

import { motion } from "framer-motion";

const orbs = [
  { className: "left-[8%] top-[10%] h-64 w-64 md:h-80 md:w-80", color: "rgba(130, 190, 255, 0.44)", delay: 0 },
  { className: "right-[6%] top-[16%] h-72 w-72 md:h-[22rem] md:w-[22rem]", color: "rgba(168, 145, 255, 0.34)", delay: 0.5 },
  { className: "left-[24%] bottom-[4%] h-72 w-72 md:h-96 md:w-96", color: "rgba(122, 230, 206, 0.3)", delay: 0.9 }
];

export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(144,193,255,0.20),transparent_36%),radial-gradient(circle_at_85%_10%,rgba(173,145,255,0.18),transparent_34%),radial-gradient(circle_at_50%_78%,rgba(133,231,210,0.14),transparent_40%)]" />
      {orbs.map((orb) => (
        <motion.div
          key={orb.className}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          style={{ backgroundColor: orb.color }}
          animate={{
            y: [0, -24, 0],
            x: [0, 10, 0],
            scale: [1, 1.08, 1]
          }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 13,
            delay: orb.delay,
            ease: "easeInOut"
          }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[65vmax] w-[65vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 90, ease: "linear" }}
      />
    </div>
  );
}
