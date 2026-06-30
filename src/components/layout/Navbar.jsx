import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import useScrollNavbar from "../../hooks/useScrollNavbar";

import NavLogo from "./NavLogo";
import DesktopMenu from "./DesktopMenu";
import NavActions from "./NavActions";
import MobileDrawer from "./MobileDrawer";
import SearchModal from "./SearchModal";
import NotificationDropdown from "./NotificationDropdown";
import ProfileDropdown from "./ProfileDropdown";
import MegaMenu from "./MegaMenu";

export default function Navbar() {
  // Premium Navbar Scroll Hook
  const { isScrolled, isVisible } = useScrollNavbar();

  // UI States
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  // Toggle Functions
  const toggleMobile = () => setMobileOpen((prev) => !prev);

  const closeAllMenus = () => {
    setMobileOpen(false);
    setSearchOpen(false);
    setNotificationOpen(false);
    setProfileOpen(false);
    setMegaMenuOpen(false);
  };

  return (
    <>
      {/* ================================
          Premium Floating Navbar
      ================================= */}
      <header
        className={`
          fixed inset-x-0 top-0 z-50
          transition-all duration-500 ease-out
          ${isVisible ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <div className="mx-auto mt-4 px-4 md:px-6 lg:px-8">
          <div
            className={`
              relative
              mx-auto
              flex
              max-w-[1480px]
              items-center
              justify-between
              overflow-hidden
              rounded-3xl
              border
              backdrop-blur-3xl
              transition-all
              duration-500

              ${
                isScrolled
                  ? `
                    h-[74px]
                    bg-white/85
                    border-white/40
                    shadow-[0_20px_60px_rgba(15,23,42,0.18)]
                  `
                  : `
                    h-[88px]
                    bg-white/70
                    border-white/25
                    shadow-[0_12px_35px_rgba(15,23,42,0.10)]
                  `
              }
            `}
          >
            {/* Premium Background Glow */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute -left-24 top-0 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />
              <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex w-full items-center justify-between px-6 lg:px-8">
              {/* Logo */}
              <NavLogo />

              {/* Desktop Navigation */}
              <DesktopMenu
                megaMenuOpen={megaMenuOpen}
                setMegaMenuOpen={setMegaMenuOpen}
              />

              {/* Desktop Actions */}
              <NavActions
                openSearch={() => setSearchOpen(true)}
                openNotifications={() => setNotificationOpen(true)}
                openProfile={() => setProfileOpen(true)}
              />

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobile}
                aria-label="Toggle Menu"
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/30
                  bg-white/70
                  backdrop-blur-xl
                  transition
                  hover:scale-105
                  hover:bg-white
                  hover:shadow-lg
                  lg:hidden
                "
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>

                        {/* ===========================
                Mega Menu
            =========================== */}
            <AnimatePresence>
              {megaMenuOpen && (
                <MegaMenu
                  onClose={() => setMegaMenuOpen(false)}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* ===========================
          Search Modal
      =========================== */}
      <AnimatePresence>
        {searchOpen && (
          <SearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ===========================
          Notifications
      =========================== */}
      <AnimatePresence>
        {notificationOpen && (
          <NotificationDropdown
            open={notificationOpen}
            onClose={() => setNotificationOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ===========================
          Profile Dropdown
      =========================== */}
      <AnimatePresence>
        {profileOpen && (
          <ProfileDropdown
            open={profileOpen}
            onClose={() => setProfileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ===========================
          Mobile Drawer
      =========================== */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileDrawer
            open={mobileOpen}
            onClose={closeAllMenus}
          />
        )}
      </AnimatePresence>
    </>
  );
}