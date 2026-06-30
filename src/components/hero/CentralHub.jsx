import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

import helpoLogo from "../../assets/logos/helpo-logo.png";

export default function CentralHub() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      className="relative flex items-center justify-center"
    >
      {/* Animated Outer Ring */}
      <motion.div
        className="absolute h-72 w-72 rounded-full border border-sky-200/60"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.15, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Second Ring */}
      <motion.div
        className="absolute h-56 w-56 rounded-full border border-cyan-200/50"
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 360],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Pulse Glow */}
      <motion.div
        className="absolute h-48 w-48 rounded-full bg-sky-400/15 blur-3xl"
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main Glass Card */}
      <motion.div
        whileHover={{
          scale: 1.03,
        }}
        className="
          relative
          z-20
          flex
          h-44
          w-44
          flex-col
          items-center
          justify-center
          rounded-full
          border
          border-white/70
          bg-white/70
          shadow-[0_25px_80px_rgba(15,23,42,0.15)]
          backdrop-blur-3xl
        "
      >
        {/* Logo */}
        <img
          src={helpoLogo}
          alt="HELPO Logo"
          className="h-16 w-16 object-contain"
        />

        {/* Brand */}
        <h3 className="mt-3 text-lg font-extrabold tracking-wide text-slate-900">
          HELPO
        </h3>

        {/* Subtitle */}
        <p className="mt-1 text-center text-xs text-slate-500">
          Smart Service Hub
        </p>

        {/* Verified Badge */}
        <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />

          <span className="text-[11px] font-semibold text-emerald-700">
            Verified Network
          </span>
        </div>
      </motion.div>

      {/* Orbit Dots */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <motion.div
          key={angle}
          className="absolute h-3 w-3 rounded-full bg-sky-500 shadow-lg shadow-sky-400/40"
          style={{
            transform: `rotate(${angle}deg) translateY(-136px)`,
            transformOrigin: "center",
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 3,
            delay: angle / 100,
            repeat: Infinity,
          }}
        />
      ))}
    </motion.div>
  );
}