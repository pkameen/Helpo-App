import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
} from "lucide-react";

export default function LiveBookingCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 40,
        y: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -8, 0],
      }}
      transition={{
        opacity: {
          duration: 0.6,
          delay: 0.4,
        },
        x: {
          duration: 0.6,
          delay: 0.4,
        },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="
        absolute
        -right-14
        bottom-20
        z-40
        hidden
        w-72
        rounded-3xl
        border
        border-white/70
        bg-white/90
        p-5
        shadow-[0_30px_80px_rgba(15,23,42,.18)]
        backdrop-blur-2xl
        lg:block
      "
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-emerald-100
          "
        >
          <CheckCircle2 className="h-6 w-6 text-emerald-600" />
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500">
            Booking Status
          </p>

          <h3 className="text-sm font-bold text-slate-900">
            Booking Confirmed
          </h3>
        </div>
      </div>

      {/* Worker */}
      <div className="mt-5 rounded-2xl bg-slate-50 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900">
              Arjun Kumar
            </p>

            <p className="text-xs text-slate-500">
              Electrician
            </p>
          </div>

          <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-700">
            Assigned
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Clock3 className="h-4 w-4" />
            <span>ETA 8 min</span>
          </div>

          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>1.2 km</span>
          </div>
        </div>
      </div>

      {/* Button */}
      <button
        className="
          mt-5
          flex
          w-full
          items-center
          justify-center
          gap-2
          rounded-2xl
          bg-sky-600
          py-3
          text-sm
          font-semibold
          text-white
          transition-all
          duration-300
          hover:bg-sky-700
        "
      >
        Track Worker

        <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
}