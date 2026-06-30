import { motion } from "framer-motion";
import {
  Bolt,
  Car,
  Droplets,
  Hammer,
  Package,
  Sparkles,
} from "lucide-react";

const services = [
  {
    title: "Electrician",
    icon: Bolt,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Plumber",
    icon: Droplets,
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Cleaning",
    icon: Sparkles,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Carpenter",
    icon: Hammer,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Taxi",
    icon: Car,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Delivery",
    icon: Package,
    color: "bg-sky-100 text-sky-600",
  },
];

export default function ServiceCategories() {
  return (
    <section className="px-5 pt-6">
      {/* Section Header */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">
          Popular Services
        </h3>

        <button className="text-xs font-semibold text-sky-600 transition hover:text-sky-700">
          View All
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-3">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.button
              key={service.title}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
                duration: 0.4,
              }}
              whileHover={{
                y: -4,
                scale: 1.04,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="
                group
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-3
                text-center
                shadow-sm
                transition-all
                duration-300
                hover:border-sky-200
                hover:shadow-lg
              "
            >
              <div
                className={`
                  mx-auto
                  mb-3
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  ${service.color}
                  transition-transform
                  duration-300
                  group-hover:scale-110
                `}
              >
                <Icon className="h-6 w-6" />
              </div>

              <p className="text-xs font-semibold text-slate-700">
                {service.title}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
} 