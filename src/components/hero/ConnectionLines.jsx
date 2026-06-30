import { motion } from "framer-motion";

const lines = [
  { x2: 310, y2: 80 },
  { x2: 520, y2: 170 },
  { x2: 520, y2: 430 },
  { x2: 310, y2: 540 },
  { x2: 100, y2: 430 },
  { x2: 100, y2: 170 },
];

export default function ConnectionLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 620 620"
      fill="none"
    >
      {lines.map((line, index) => (
        <g key={index}>
          {/* Base Line */}
          <line
            x1="310"
            y1="310"
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(14,165,233,.18)"
            strokeWidth="2"
          />

          {/* Animated Light Pulse */}
          <motion.circle
            r="4"
            fill="#0ea5e9"
            animate={{
              cx: [310, line.x2],
              cy: [310, line.y2],
            }}
            transition={{
              duration: 2.5,
              delay: index * 0.25,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </g> 
      ))}
    </svg>
  );
}