import { motion, AnimatePresence } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { X, Search, Bell, UserCircle } from "lucide-react";

import { NAVIGATION } from "../../constants/navigation";
import NavLogo from "./NavLogo";

export default function MobileDrawer({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-[90] bg-slate-950/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 28,
            }}
            className="
              fixed
              right-0
              top-0
              z-[100]
              flex
              h-screen
              w-full
              max-w-sm
              flex-col
              bg-white/95
              backdrop-blur-3xl
              shadow-2xl
              lg:hidden
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <NavLogo />

              <button
                onClick={onClose}
                aria-label="Close menu"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-2xl
                  bg-slate-100
                  transition
                  hover:bg-slate-200
                "
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Search */}
            <div className="px-6 pt-6">
              <button
                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-slate-200
                  bg-slate-50
                  px-4
                  py-4
                  text-left
                  text-slate-500
                  transition
                  hover:bg-white
                "
              >
                <Search className="h-5 w-5" />
                <span>Search services...</span>
              </button>
            </div>

            {/* Navigation */}
            <nav className="mt-8 flex flex-col gap-2 px-4">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `
                      flex
                      items-center
                      gap-4
                      rounded-2xl
                      px-5
                      py-4
                      font-semibold
                      transition-all
                      duration-300

                      ${
                        isActive
                          ? "bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-lg"
                          : "text-slate-700 hover:bg-slate-100"
                      }
                    `
                  }
                >
                  <item.icon className="h-5 w-5" />
                  {item.title}
                </NavLink>
              ))}
            </nav>

            {/* Quick Actions */}
            <div className="mt-8 px-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400">
                Quick Actions
              </p>

              <div className="grid grid-cols-2 gap-4">
                <button
                  className="
                    flex
                    flex-col
                    items-center
                    gap-2
                    rounded-2xl
                    bg-slate-100
                    p-5
                    transition
                    hover:bg-slate-200
                  "
                >
                  <Bell className="h-6 w-6 text-sky-600" />
                  <span className="text-sm font-medium">Notifications</span>
                </button>

                <button
                  className="
                    flex
                    flex-col
                    items-center
                    gap-2
                    rounded-2xl
                    bg-slate-100
                    p-5
                    transition
                    hover:bg-slate-200
                  "
                >
                  <UserCircle className="h-6 w-6 text-sky-600" />
                  <span className="text-sm font-medium">Profile</span>
                </button>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-auto border-t border-slate-200 p-6">
              <Link
                to="/worker/register"
                onClick={onClose}
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-r
                  from-sky-600
                  via-blue-600
                  to-cyan-500
                  px-6
                  py-4
                  text-center
                  font-semibold
                  text-white
                  shadow-xl
                  transition
                  hover:scale-[1.02]
                "
              >
                Become a Worker
              </Link>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="
                    rounded-2xl
                    border
                    border-slate-200
                    py-3
                    text-center
                    font-medium
                    transition
                    hover:bg-slate-100
                  "
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={onClose}
                  className="
                    rounded-2xl
                    bg-slate-900
                    py-3
                    text-center
                    font-medium
                    text-white
                    transition
                    hover:bg-slate-800
                  "
                >
                  Register
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}