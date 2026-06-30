import { motion } from "framer-motion";
import {
  Clock3,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";

export default function WorkerCard({
  name,
  service,
  rating,
  eta,
  distance,
  avatar,
  online = true,
}) {
  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-4
        shadow-sm
        transition-all
        duration-300
        hover:border-sky-200
        hover:shadow-xl
      "
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative">
          <img
            src={avatar}
            alt={name}
            className="
              h-14
              w-14
              rounded-2xl
              object-cover
              ring-2
              ring-slate-100
            "
          />

          {online && (
            <span
              className="
                absolute
                bottom-0
                right-0
                h-3.5
                w-3.5
                rounded-full
                border-2
                border-white
                bg-emerald-500
              "
            />
          )}
        </div>

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="truncate text-sm font-bold text-slate-900">
              {name}
            </h4>

            <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-1">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              <span className="text-[11px] font-semibold text-slate-700">
                {rating}
              </span>
            </div>
          </div>

          <p className="mt-1 text-xs text-slate-500">
            {service}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
            <div className="flex items-center gap-1">
              <Clock3 className="h-3.5 w-3.5" />
              <span>{eta}</span>
            </div>

            <div className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              <span>{distance}</span>
            </div>

            <div className="flex items-center gap-1 text-emerald-600">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs font-medium text-emerald-600">
          ● Available Now
        </span>

        <motion.button
          whileTap={{ scale: 0.96 }}
          className="
            rounded-xl
            bg-sky-600
            px-4
            py-2
            text-xs
            font-semibold
            text-white
            transition
            hover:bg-sky-700
          "
        >
          Book
        </motion.button>
      </div>
    </motion.div>
  );
}