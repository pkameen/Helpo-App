import { motion } from "framer-motion";

import BackgroundGlow from "./BackgroundGlow";
import PhoneMockup from "./PhoneMockup";
import AppSearch from "./AppSearch";
import ServiceCategories from "./ServiceCategories";
import NearbyWorkers from "./NearbyWorkers";

import WorkerStatusCard from "./WorkerStatusCard";
import LiveBookingCard from "./LiveBookingCard";
import FloatingBadge from "./FloatingBadge";

export default function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex w-full items-center justify-center py-10"
    >
      {/* Background Glow */}
      <BackgroundGlow />

      {/* Left Floating Card */}
      <WorkerStatusCard />

      {/* Right Floating Card */}
      <LiveBookingCard />

      {/* Floating Badges */}
      <FloatingBadge
        type="instant"
        text="Instant Booking"
        className="left-6 top-2"
      />

      <FloatingBadge
        type="verified"
        text="Verified Workers"
        className="-left-8 bottom-20"
      />

      <FloatingBadge
        type="rating"
        text="4.9 Customer Rating"
        className="right-4 top-10"
      />

      <FloatingBadge
        type="payment"
        text="Secure Payment"
        className="-right-8 bottom-40"
      />

      {/* Phone */}
      <PhoneMockup>
        <div className="flex h-full flex-col overflow-hidden">
          <AppSearch />

          <ServiceCategories />

          <div className="flex-1 overflow-y-auto">
            <NearbyWorkers />
          </div>
        </div>
      </PhoneMockup>
    </motion.div>
  );
}