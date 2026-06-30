import { motion } from "framer-motion";
import PhoneStatusBar from "./PhoneStatusBar";
import AppHeader from "./AppHeader";

export default function PhoneMockup({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -6 }}
      animate={{ opacity: 1, y: 0, rotate: -4 }}
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
      whileHover={{
        rotate: 0,
        y: -8,
        scale: 1.02,
      }}
      className="relative"
    >
      {/* Glow */}
      <div className="absolute inset-0 -z-10 rounded-[3.5rem] bg-sky-400/20 blur-3xl" />

      {/* Phone Body */}
      <div
        className="
          relative
          h-[640px]
          w-[320px]
          rounded-[3.5rem]
          border
          border-slate-300/70
          bg-gradient-to-b
          from-slate-900
          via-slate-800
          to-slate-900
          p-[7px]
          shadow-[0_45px_120px_rgba(15,23,42,.35)]
        "
      >
        {/* Side Reflection */}
        <div className="absolute left-2 top-10 h-32 w-[2px] rounded-full bg-white/20" />
        <div className="absolute right-2 top-24 h-24 w-[2px] rounded-full bg-white/10" />

        {/* Screen */}
        <div
          className="
            relative
            h-full
            w-full
            overflow-hidden
            rounded-[3rem]
            bg-white
          "
        >
          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-3 z-30 h-7 w-32 -translate-x-1/2 rounded-full bg-black" />

            <PhoneStatusBar />

            <div className="flex h-full flex-col pt-12">

            <AppHeader />

            <div className="flex-1">
                {children}
            </div>

            </div>
        </div>
      </div>
    </motion.div>
  );
}