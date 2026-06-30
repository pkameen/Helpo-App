import { motion } from "framer-motion";

export default function FloatingCard({
  icon: Icon,
  title,
  subtitle,
  color = "text-sky-600",
  bg = "bg-sky-100",
  position = "",
  delay = 0,
  duration = 4,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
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
          duration,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.05,
        y: -6,
      }}
      className={`
        absolute
        ${position}
        z-20
        rounded-3xl
        border
        border-white/60
        bg-white/80
        px-5
        py-4
        shadow-[0_20px_50px_rgba(15,23,42,.10)]
        backdrop-blur-2xl
        transition-all
        duration-300
      `}
    >
      <div className="flex items-center gap-4">
        <div
          className={`
            ${bg}
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
          `}
        >
          {Icon && <Icon className={`h-6 w-6 ${color}`} />}
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500">
            {subtitle}
          </p>

          <h4 className="mt-1 text-sm font-bold text-slate-900">
            {title}
          </h4>
        </div>
      </div>
    </motion.div>
  );
}