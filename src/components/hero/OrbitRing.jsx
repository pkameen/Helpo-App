import { motion } from "framer-motion";
import {
  Zap,
  Wrench,
  Car,
  Droplets,
  Brush,
  Smartphone,
} from "lucide-react";

import OrbitNode from "./OrbitNode";

const services = [
  {
    title: "Electrician",
    workers: 247,
    icon: Zap,
    color: "text-yellow-500",
    bg: "bg-yellow-100",
  },
  {
    title: "Plumber",
    workers: 183,
    icon: Droplets,
    color: "text-cyan-600",
    bg: "bg-cyan-100",
  },
  {
    title: "AC Repair",
    workers: 96,
    icon: Wrench,
    color: "text-sky-600",
    bg: "bg-sky-100",
  },
  {
    title: "Taxi",
    workers: 312,
    icon: Car,
    color: "text-amber-500",
    bg: "bg-amber-100",
  },
  {
    title: "Cleaner",
    workers: 142,
    icon: Brush,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    title: "Mobile Repair",
    workers: 88,
    icon: Smartphone,
    color: "text-violet-600",
    bg: "bg-violet-100",
  },
];

const RADIUS = 235;

export default function OrbitRing() {
  return (
    <motion.div
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 90,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        absolute
        inset-0
        flex
        items-center
        justify-center
      "
    >
      {services.map((service, index) => {
        const angle = (360 / services.length) * index;
        const rad = (angle * Math.PI) / 180;

        const x = Math.cos(rad) * RADIUS;
        const y = Math.sin(rad) * RADIUS;

        return (
          <motion.div
            key={service.title}
            className="absolute"
            style={{
              transform: `translate(${x}px, ${y}px)`,
            }}
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 90,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <OrbitNode
              title={service.title}
              workers={service.workers}
              icon={service.icon}
              color={service.color}
              bg={service.bg}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}