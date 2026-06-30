import { motion } from "framer-motion";
import {
  ShieldCheck,
  Star,
  Wallet,
  Zap,
} from "lucide-react";

const iconMap = {
  verified: ShieldCheck,
  rating: Star,
  payment: Wallet,
  instant: Zap,
};

const colorMap = {
  verified: {
    bg: "bg-emerald-50",
    icon: "text-emerald-600",
    border: "border-emerald-100",
  },
  rating: {
    bg: "bg-amber-50",
    icon: "text-amber-500",
    border: "border-amber-100",
  },
  payment: {
    bg: "bg-sky-50",
    icon: "text-sky-600",
    border: "border-sky-100",
  },
  instant: {
    bg: "bg-violet-50",
    icon: "text-violet-600",
    border: "border-violet-100",
  },
};

export default function FloatingBadge({
  type = "verified",
  text = "Verified Workers",
  className = "",
}) {
  const Icon = iconMap[type];
  const colors = colorMap[type];

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -6, 0],
      }}
      transition={{
        opacity: {
          duration: 0.4,
        },
        scale: {
          duration: 0.4,
        },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className={`
        absolute
        z-40
        hidden
        items-center
        gap-2
        rounded-full
        border
        ${colors.border}
        ${colors.bg}
        px-4
        py-2
        shadow-lg
        backdrop-blur-xl
        lg:flex
        ${className}
      `}
    >
      <Icon className={`h-4 w-4 ${colors.icon}`} />

      <span className="whitespace-nowrap text-xs font-semibold text-slate-700">
        {text}
      </span>
    </motion.div>
  );
} 