import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

export default function HeroSearch() {
  const [service, setService] = useState("");
  const location  = "Current Location";

  const handleSearch = (e) => {
    e.preventDefault();

    console.log({
      service,
      location,
    });
  };

  return (
    <motion.form
      onSubmit={handleSearch}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="
        w-full
        rounded-[32px]
        border
        border-white/60
        bg-white/80
        p-3
        shadow-[0_30px_80px_rgba(15,23,42,.10)]
        backdrop-blur-2xl
      "
    >
      <div className="flex flex-col gap-3 lg:flex-row">

        {/* Search Input */}
        <div
          className="
            flex
            flex-1
            items-center
            gap-4
            rounded-2xl
            bg-slate-50
            px-5
            py-4
            transition
            focus-within:bg-white
            focus-within:ring-2
            focus-within:ring-sky-500
          "
        >
          <Search className="h-5 w-5 text-slate-500" />

          <input
            value={service}
            onChange={(e) => setService(e.target.value)}
            type="text"
            placeholder="Search AC Mechanic, Electrician, Plumber..."
            className="
              w-full
              bg-transparent
              text-base
              text-slate-800
              placeholder:text-slate-400
              outline-none
            "
          />
        </div>

        {/* Location */}
        <button
          type="button"
          className="
            flex
            items-center
            justify-between
            gap-3
            rounded-2xl
            bg-slate-50
            px-5
            py-4
            transition
            hover:bg-white
            lg:min-w-[240px]
          "
        >
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-sky-600" />

            <div className="text-left">
              <p className="text-xs text-slate-500">
                Location
              </p>

              <p className="font-semibold text-slate-800">
                {location}
              </p>
            </div>
          </div>

          <ChevronDown className="h-5 w-5 text-slate-500" />
        </button>

        {/* Search Button */}
        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          type="submit"
          className="
            flex
            items-center
            justify-center
            gap-3
            rounded-2xl
            bg-gradient-to-r
            from-sky-600
            via-blue-600
            to-cyan-500
            px-8
            py-4
            font-semibold
            text-white
            shadow-[0_18px_45px_rgba(37,99,235,.35)]
            transition-all
            hover:shadow-[0_25px_60px_rgba(37,99,235,.45)]
          "
        >
          Search

          <ArrowRight className="h-5 w-5" />
        </motion.button>
      </div>

      {/* Quick Search */}
      <div className="mt-5 flex flex-wrap items-center gap-3">

        <span className="text-sm font-medium text-slate-500">
          Popular:
        </span>

        {[
          "Electrician",
          "Plumber",
          "Taxi Driver",
          "AC Mechanic",
          "Cleaner",
        ].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setService(item)}
            className="
              rounded-full
              bg-sky-50
              px-4
              py-2
              text-sm
              font-medium
              text-sky-700
              transition
              hover:bg-sky-100
            "
          >
            {item}
          </button>
        ))}
      </div>
    </motion.form>
  );
}