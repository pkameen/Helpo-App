import { motion } from "framer-motion";
import { Sparkles, ShieldCheck, Star } from "lucide-react";

import HeroSearch from "./HeroSearch";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

export default function HeroContent() {
  return (
    <div className="space-y-10">

      {/* Premium Badge */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-3 rounded-full border border-sky-200 bg-sky-50 px-5 py-2 shadow-sm">

          <Sparkles className="h-4 w-4 text-sky-600" />

          <span className="text-sm font-semibold text-sky-700">
            India's Smart Hyperlocal Service Platform
          </span>

        </div>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .15, duration: .7 }}
      >
        <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">

          Book

          <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
            {" "}Trusted Local Workers{" "}
          </span>

          Within Minutes.

        </h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .3 }}
        className="max-w-2xl text-lg leading-8 text-slate-600"
      >
        HELPO connects customers with verified electricians,
        plumbers, AC mechanics, cleaners, delivery partners,
        taxi drivers and hundreds of skilled professionals
        near your location.
      </motion.p>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .45 }}
      >
        <HeroSearch />
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .55 }}
      >
        <HeroButtons />
      </motion.div>

      {/* Trust Row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .65 }}
        className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600"
      >

        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-500" />
          Verified Workers
        </div>

        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
          4.9 Customer Rating
        </div>

        <div>
          50,000+ Happy Customers
        </div>

      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: .8 }}
      >
        <HeroStats />
      </motion.div>

    </div>
  );
}