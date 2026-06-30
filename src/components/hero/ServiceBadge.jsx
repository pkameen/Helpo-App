import { motion } from "framer-motion";

export default function ServiceBadge({
  label,
  icon: Icon,
  color = "text-sky-600",
  bg = "bg-white/80",
  border = "border-white/60",
  position = "",
  delay = 0,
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
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={{
        scale: 1.06,
        y: -4,
      }}
      className={`
        absolute
        ${position}
        z-30
        flex
        items-center
        gap-3
        rounded-full
        ${bg}
        ${border}
        border
        px-4
        py-2.5
        shadow-[0_12px_35px_rgba(15,23,42,.10)]
        backdrop-blur-xl
        transition-all
        duration-300
      `}
    >
      {Icon && (
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
          <Icon className={`h-5 w-5 ${color}`} />
        </div>
      )}

      <span className="whitespace-nowrap text-sm font-semibold text-slate-700">
        {label}
      </span>
    </motion.div>
  );
}