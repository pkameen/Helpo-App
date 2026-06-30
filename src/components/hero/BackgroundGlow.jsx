import { motion } from "framer-motion";

export default function BackgroundGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

      {/* Primary Sky Glow */}
      <motion.div
        className="
          absolute
          left-1/2
          top-1/2
          h-[420px]
          w-[420px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-sky-500/20
          blur-[130px]
        "
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.28, 0.45, 0.28],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Cyan Glow */}
      <motion.div
        className="
          absolute
          right-6
          top-12
          h-56
          w-56
          rounded-full
          bg-cyan-400/20
          blur-[100px]
        "
        animate={{
          x: [0, 18, 0],
          y: [0, -14, 0],
          scale: [1, 1.1, 1],
          opacity: [0.18, 0.35, 0.18],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Blue Glow */}
      <motion.div
        className="
          absolute
          bottom-10
          left-0
          h-64
          w-64
          rounded-full
          bg-blue-500/15
          blur-[110px]
        "
        animate={{
          x: [0, 22, 0],
          y: [0, 16, 0],
          scale: [1, 1.12, 1],
          opacity: [0.16, 0.32, 0.16],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Light */}
      <motion.div
        className="
          absolute
          left-1/4
          top-20
          h-6
          w-6
          rounded-full
          bg-white/80
          blur-md
        "
        animate={{
          y: [0, -30, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating Light */}
      <motion.div
        className="
          absolute
          bottom-16
          right-1/4
          h-5
          w-5
          rounded-full
          bg-sky-300/80
          blur-md
        "
        animate={{
          y: [0, 24, 0],
          opacity: [0.35, 0.9, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Radial Fade */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,transparent_35%,white_100%)]
        "
      />
    </div>
  );
} 