import { motion } from "framer-motion";
import {
  Activity,
  Clock3,
  Users,
} from "lucide-react";

export default function WorkerStatusCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -40,
        y: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: {
          duration: 0.6,
          delay: 0.2,
        },
        x: {
          duration: 0.6,
          delay: 0.2,
        },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="
        absolute
        -left-16
        top-20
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
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
          <Users className="h-6 w-6 text-emerald-600" />

          {/* Live Pulse */}
          <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-500" />
          </span>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500">
            Live Network
          </p>

          <h3 className="text-sm font-bold text-slate-900">
            Workers Online
          </h3>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-2xl font-bold text-slate-900">
            247
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Active Now
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-2xl font-bold text-slate-900">
            4.9★
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Avg Rating
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between rounded-2xl bg-sky-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-sky-600" />

          <span className="text-xs font-medium text-slate-700">
            Avg. Response
          </span>
        </div>

        <div className="flex items-center gap-1 text-sky-700">
          <Activity className="h-4 w-4" />

          <span className="text-sm font-bold">
            6 min
          </span>
        </div>
      </div>
    </motion.div>
  );
}