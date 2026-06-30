import { Bell, MapPin } from "lucide-react";
import { motion } from "framer-motion";

import helpoLogo from "../../assets/logos/helpo-logo.png";

export default function AppHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="flex items-center justify-between px-5 pt-2"
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100">
          <img
            src={helpoLogo}
            alt="HELPO"
            className="h-8 w-8 object-contain"
          />
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500">
            Good Morning 👋
          </p>

          <h2 className="text-lg font-bold text-slate-900">
            HELPO
          </h2>

          <div className="mt-0.5 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-sky-500" />

            <span className="text-xs text-slate-500">
              Kozhikode, Kerala
            </span>
          </div>
        </div>
      </div>

      {/* Notification */}
      <button
        aria-label="Notifications"
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-2xl
          border
          border-slate-200
          bg-white
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-sky-200
          hover:shadow-lg
        "
      >
        <Bell className="h-5 w-5 text-slate-700" />
      </button>
    </motion.div>
  );
}