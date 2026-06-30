import { motion } from "framer-motion";
import { ChevronRight, Star } from "lucide-react";

export default function OrbitNode({
  icon: Icon,
  title,
  workers,
  rating = "4.9",
  color = "text-sky-600",
  bg = "bg-sky-100",
  position = "",
  delay = 0,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -8, 0],
      }}
      transition={{
        opacity: {
          duration: 0.5,
          delay,
        },
        scale: {
          duration: 0.5,
          delay,
        },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.08,
        y: -10,
      }}
      className={`
        absolute
        ${position}
        group
        z-30
        cursor-pointer
      `}
    >
      <div
        className="
          flex
          items-center
          gap-4
          rounded-3xl
          border
          border-white/70
          bg-white/80
          px-5
          py-4
          shadow-[0_25px_60px_rgba(15,23,42,.12)]
          backdrop-blur-2xl
          transition-all
          duration-300
          group-hover:shadow-[0_35px_70px_rgba(14,165,233,.22)]
        "
      >
        {/* Icon */}
        <div
          className={`
            ${bg}
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            transition-transform
            duration-300
            group-hover:scale-110
          `}
        >
          {Icon && <Icon className={`h-7 w-7 ${color}`} />}
        </div>

        {/* Content */}
        <div className="min-w-[120px]">
          <h3 className="font-bold text-slate-900">
            {title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {workers} Available
          </p>

          <div className="mt-2 flex items-center gap-2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

            <span className="text-xs font-semibold text-slate-700">
              {rating}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <motion.div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-slate-100
            transition-colors
            group-hover:bg-sky-500
          "
          whileHover={{
            rotate: -45,
          }}
        >
          <ChevronRight className="h-5 w-5 text-slate-700 group-hover:text-white" />
        </motion.div>
      </div>
    </motion.div>
  );
}