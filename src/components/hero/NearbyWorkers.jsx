import { motion } from "framer-motion";
import WorkerCard from "./WorkerCard";

const workers = [
  {
    id: 1,
    name: "Arjun Kumar",
    service: "Electrician",
    rating: "4.9",
    eta: "8 min",
    distance: "1.2 km",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Rahul Nair",
    service: "Plumber",
    rating: "4.8",
    eta: "12 min",
    distance: "2.1 km",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: 3,
    name: "Faiz Ali",
    service: "AC Technician",
    rating: "5.0",
    eta: "6 min",
    distance: "900 m",
    avatar: "https://i.pravatar.cc/150?img=18",
  },
];

export default function NearbyWorkers() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 0.5,
        duration: 0.5,
      }}
      className="px-5 pt-6 pb-6"
    >
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Nearby Workers
          </h3>

          <p className="text-xs text-slate-500">
            Verified professionals near you
          </p>
        </div>

        <button
          className="
            text-xs
            font-semibold
            text-sky-600
            transition
            hover:text-sky-700
          "
        >
          View All
        </button>
      </div>

      {/* Horizontal Scroll */}
      <div
        className="
          flex
          gap-4
          overflow-x-auto
          pb-2
          snap-x
          snap-mandatory
          [-ms-overflow-style:none]
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {workers.map((worker) => (
          <div
            key={worker.id}
            className="min-w-[260px] snap-start"
          >
            <WorkerCard
              name={worker.name}
              service={worker.service}
              rating={worker.rating}
              eta={worker.eta}
              distance={worker.distance}
              avatar={worker.avatar}
            />
          </div>
        ))}
      </div>
    </motion.section>
  );
}