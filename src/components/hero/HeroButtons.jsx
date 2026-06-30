import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  Clock3,
  BadgeCheck,
} from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="space-y-6">

      {/* CTA Buttons */}
      <div className="flex flex-col gap-4 sm:flex-row">

        {/* Primary CTA */}
        <Link to="/services">
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="
              group
              flex
              w-full
              items-center
              justify-center
              gap-3
              rounded-2xl
              bg-gradient-to-r
              from-sky-600
              via-blue-600
              to-cyan-500
              px-8
              py-4
              text-base
              font-semibold
              text-white
              shadow-[0_20px_50px_rgba(37,99,235,.35)]
              transition-all
              duration-300
              hover:shadow-[0_25px_60px_rgba(37,99,235,.45)]
              sm:w-auto
            "
          >
            Book a Service

            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </Link>

        {/* Secondary CTA */}
        <Link to="/worker/register">
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="
              flex
              w-full
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-slate-200
              bg-white/80
              px-8
              py-4
              text-base
              font-semibold
              text-slate-700
              shadow-lg
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-sky-300
              hover:text-sky-700
              hover:shadow-xl
              sm:w-auto
            "
          >
            <BriefcaseBusiness className="h-5 w-5" />

            Become a Worker
          </motion.button>
        </Link>
      </div>

      {/* Trust Indicators */}
      <div className="flex flex-wrap items-center gap-6">

        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          Verified Professionals
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <Clock3 className="h-5 w-5 text-sky-500" />
          Fast Response
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <BadgeCheck className="h-5 w-5 text-amber-500" />
          Trusted Service
        </div>

      </div>
    </div>
  );
}