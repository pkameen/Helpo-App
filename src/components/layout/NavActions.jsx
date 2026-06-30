import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  LogIn,
  UserPlus,
} from "lucide-react";

export default function NavActions({
  openSearch,
  openNotifications,
  openProfile,
}) {
  return (
    <div className="hidden lg:flex items-center gap-3">

      {/* Search */}
      <motion.button
        whileHover={{ y: -2, scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={openSearch}
        aria-label="Search"
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          border
          border-white/40
          bg-white/80
          backdrop-blur-xl
          shadow-sm
          transition-all
          hover:bg-white
          hover:shadow-lg
        "
      >
        <Search className="h-5 w-5 text-slate-700" />
      </motion.button>

      {/* Notification */}
      <motion.button
        whileHover={{ y: -2, scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={openNotifications}
        aria-label="Notifications"
        className="
          relative
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          border
          border-white/40
          bg-white/80
          backdrop-blur-xl
          shadow-sm
          transition-all
          hover:bg-white
          hover:shadow-lg
        "
      >
        <Bell className="h-5 w-5 text-slate-700" />

        {/* Notification Badge */}
        <span
          className="
            absolute
            right-2
            top-2
            h-2.5
            w-2.5
            rounded-full
            bg-red-500
            ring-2
            ring-white
            animate-pulse
          "
        />
      </motion.button>

      {/* Login */}
      <Link to="/login">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="
            flex
            items-center
            gap-2
            rounded-2xl
            border
            border-slate-200
            bg-white
            px-5
            py-3
            text-sm
            font-semibold
            text-slate-700
            shadow-sm
            transition-all
            hover:border-sky-200
            hover:text-sky-600
            hover:shadow-lg
          "
        >
          <LogIn className="h-4 w-4" />
          Login
        </motion.button>
      </Link>

      {/* Register */}
      <Link to="/register">
        <motion.button
          whileHover={{
            scale: 1.03,
            y: -2,
          }}
          whileTap={{ scale: 0.97 }}
          className="
            flex
            items-center
            gap-2
            rounded-2xl
            bg-gradient-to-r
            from-sky-600
            via-blue-600
            to-cyan-500
            px-6
            py-3
            text-sm
            font-semibold
            text-white
            shadow-[0_15px_35px_rgba(37,99,235,.35)]
            transition-all
            hover:shadow-[0_20px_45px_rgba(37,99,235,.45)]
          "
        >
          <UserPlus className="h-4 w-4" />
          Register
        </motion.button>
      </Link>

      {/* Profile Avatar */}
      <motion.button
        whileHover={{
          scale: 1.05,
          rotate: 4,
        }}
        whileTap={{ scale: 0.95 }}
        onClick={openProfile}
        aria-label="Profile"
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          bg-gradient-to-br
          from-sky-500
          to-blue-600
          text-lg
          font-bold
          text-white
          shadow-lg
        "
      >
        H
      </motion.button>
    </div>
  );
}