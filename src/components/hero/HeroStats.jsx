import { motion } from "framer-motion";
import {
  Users,
  BriefcaseBusiness,
  Wrench,
  Star,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50K+",
    label: "Happy Customers",
    color: "text-sky-600",
    bg: "bg-sky-100",
  },
  {
    icon: BriefcaseBusiness,
    value: "10K+",
    label: "Verified Workers",
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    icon: Wrench,
    value: "100+",
    label: "Professional Services",
    color: "text-violet-600",
    bg: "bg-violet-100",
  },
  {
    icon: Star,
    value: "4.9★",
    label: "Average Rating",
    color: "text-amber-500",
    bg: "bg-amber-100",
  },
];

export default function HeroStats() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <motion.div
            key={item.label}
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -6,
              scale: 1.03,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/70
              bg-white/70
              p-6
              shadow-[0_20px_60px_rgba(15,23,42,.08)]
              backdrop-blur-xl
              transition-all
              duration-300
              hover:shadow-[0_25px_80px_rgba(37,99,235,.15)]
            "
          >
            {/* Background Glow */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-br
                from-sky-50/40
                via-transparent
                to-cyan-50/30
                opacity-0
                transition-opacity
                duration-300
                group-hover:opacity-100
              "
            />

            <div className="relative z-10">
              <div
                className={`
                  ${item.bg}
                  mb-5
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                `}
              >
                <Icon
                  className={`h-7 w-7 ${item.color}`}
                />
              </div>

              <h3 className="text-3xl font-black text-slate-900">
                {item.value}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {item.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}