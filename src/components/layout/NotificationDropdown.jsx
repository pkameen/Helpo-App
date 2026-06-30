import { motion } from "framer-motion";

export default function NotificationDropdown() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        fixed
        top-24
        right-6
        z-[150]
        w-80
        rounded-3xl
        bg-white
        p-5
        shadow-2xl
      "
    >
      <h3 className="font-bold mb-4">Notifications</h3>

      <div className="space-y-3">
        <div className="rounded-xl bg-slate-100 p-3">
          No notifications available.
        </div>
      </div>
    </motion.div>
  );
}