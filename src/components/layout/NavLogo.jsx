import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BRAND } from "../../constants/navigation";

import logo from "../../assets/logos/helpo-logo.png";

export default function NavLogo() {
  return (
    <Link
      to="/"
      aria-label="HELPO Home"
      className="group flex shrink-0 items-center gap-4"
    >
      {/* Logo */}
      <motion.div
        whileHover={{
          scale: 1.06,
          rotate: -3,
        }}
        whileTap={{
          scale: 0.96,
        }}
        transition={{
          duration: 0.25,
        }}
        className="
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          overflow-hidden
          rounded-2xl
          border
          border-white/40
          bg-white/80
          shadow-[0_12px_30px_rgba(15,23,42,.12)]
          backdrop-blur-xl
        "
      >
        {/* Soft Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-400/10 via-cyan-300/5 to-blue-500/10" />

        <img
          src={logo}
          alt="HELPO Logo"
          className="relative z-10 h-10 w-10 object-contain"
          draggable={false}
        />
      </motion.div>

      {/* Brand */}
      <div className="hidden sm:flex flex-col leading-none">
        <motion.h1
          whileHover={{ x: 2 }}
          className="
            text-xl
            font-extrabold
            tracking-tight
            bg-gradient-to-r
            from-sky-600
            via-blue-600
            to-cyan-500
            bg-clip-text
            text-transparent
          "
        >
          {BRAND.name}
        </motion.h1>

        <span
          className="
            mt-1
            text-[11px]
            font-medium
            uppercase
            tracking-[0.22em]
            text-slate-500
          "
        >
          {BRAND.tagline}
        </span>
      </div>

      {/* Verified Badge */}
      <div
        className="
          hidden
          xl:flex
          items-center
          gap-2
          rounded-full
          border
          border-emerald-200
          bg-emerald-50
          px-3
          py-1
          text-xs
          font-semibold
          text-emerald-700
        "
      >
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        Verified Services
      </div>
    </Link>
  );
}