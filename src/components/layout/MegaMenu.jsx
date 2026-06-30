import { motion } from "framer-motion";

export default function MegaMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        absolute
        top-full
        left-1/2
        z-[120]
        mt-4
        w-[900px]
        -translate-x-1/2
        rounded-3xl
        bg-white
        p-8
        shadow-2xl
      "
    >
      <h3 className="mb-6 text-xl font-bold">
        Popular Services
      </h3>

      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl bg-slate-100 p-4">
          AC Mechanic
        </div>

        <div className="rounded-2xl bg-slate-100 p-4">
          Electrician
        </div>

        <div className="rounded-2xl bg-slate-100 p-4">
          Plumber
        </div>

        <div className="rounded-2xl bg-slate-100 p-4">
          Taxi Driver
        </div>

        <div className="rounded-2xl bg-slate-100 p-4">
          Cleaner
        </div>

        <div className="rounded-2xl bg-slate-100 p-4">
          Mobile Repair
        </div>
      </div>
    </motion.div>
  );
} 