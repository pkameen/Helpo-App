import { motion } from "framer-motion";
import {
  MapPin,
  Mic,
  Search,
} from "lucide-react";

export default function AppSearch() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.2,
        duration: 0.5,
      }}
      className="px-5 pt-5"
    >
      {/* Search Box */}
      <div
        className="
          flex
          items-center
          gap-3
          rounded-3xl
          border
          border-slate-200
          bg-white
          px-4
          py-3
          shadow-sm
          transition-all
          duration-300
          hover:border-sky-200
          hover:shadow-lg
        "
      >
        {/* Search Icon */}
        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-2xl
            bg-sky-100
          "
        >
          <Search className="h-5 w-5 text-sky-600" />
        </div>

        {/* Search Content */}
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-900">
            What service do you need?
          </p>

          <div className="mt-1 flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />

            <span className="text-xs text-slate-500">
              Near your current location
            </span>
          </div>
        </div>

        {/* Voice Button */}
        <button
          aria-label="Voice Search"
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-2xl
            bg-slate-100
            transition-all
            duration-300
            hover:bg-sky-100
          "
        >
          <Mic className="h-5 w-5 text-slate-700" />
        </button>
      </div>
    </motion.div>
  );
}