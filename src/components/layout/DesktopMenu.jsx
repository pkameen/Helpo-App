import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { NAVIGATION } from "../../constants/navigation";

export default function DesktopMenu({
  megaMenuOpen,
  setMegaMenuOpen,
}) {
  return (
    <nav
      className="hidden lg:flex items-center gap-2"
      aria-label="Main Navigation"
    >
      {NAVIGATION.map((item) => {
        const hasMegaMenu = item.title === "Services";

        return (
          <div
            key={item.id}
            className="relative"
            onMouseEnter={() => {
              if (hasMegaMenu) setMegaMenuOpen(true);
            }}
            onMouseLeave={() => {
              if (hasMegaMenu) setMegaMenuOpen(false);
            }}
          >
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `
                group
                relative
                flex
                items-center
                gap-2
                rounded-2xl
                px-5
                py-3
                text-sm
                font-semibold
                transition-all
                duration-300

                ${
                  isActive
                    ? "bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-lg"
                    : "text-slate-700 hover:bg-white hover:text-sky-600 hover:shadow-md hover:-translate-y-0.5"
                }

                ${
                  item.highlight
                    ? "ml-2 bg-orange-50 text-orange-600 border border-orange-200"
                    : ""
                }
              `
              }
            >
              {/* Icon */}
              <item.icon className="h-4 w-4" />

              {/* Title */}
              <span>{item.title}</span>

              {/* Services Arrow */}
              {hasMegaMenu && (
                <motion.div
                  animate={{
                    rotate: megaMenuOpen ? 180 : 0,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.div>
              )}

              {/* Active Indicator */}
              <motion.div
                layoutId="navbar-indicator"
                className="
                  absolute
                  bottom-1
                  left-1/2
                  h-1
                  w-8
                  -translate-x-1/2
                  rounded-full
                  bg-white
                "
              />
            </NavLink>
          </div>
        );
      })}
    </nav>
  );
}