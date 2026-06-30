import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ProfileDropdown() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        fixed
        top-24
        right-6
        z-[150]
        w-72
        rounded-3xl
        bg-white
        p-5
        shadow-2xl
      "
    >
      <div className="mb-4">
        <h3 className="font-bold">Guest User</h3>
        <p className="text-sm text-slate-500">
          Login to access profile
        </p>
      </div>

      <div className="space-y-2">
        <Link
          to="/login"
          className="block rounded-xl bg-slate-100 p-3"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="block rounded-xl bg-slate-100 p-3"
        >
          Register
        </Link>
      </div>
    </motion.div>
  );
}