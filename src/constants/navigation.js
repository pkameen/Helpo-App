import {
  Home,
  BriefcaseBusiness,
  UserRoundPlus,
  Info,
  Phone,
  LayoutDashboard,
  UserCircle,
  ShieldCheck,
  Settings,
} from "lucide-react";

/* ===========================
   MAIN NAVIGATION
=========================== */

export const NAVIGATION = [
  {
    id: 1,
    title: "Home",
    path: "/",
    icon: Home,
  },
  {
    id: 2,
    title: "Services",
    path: "/services",
    icon: BriefcaseBusiness,
  },
  {
    id: 3,
    title: "Become Worker",
    path: "/worker/register",
    icon: UserRoundPlus,
    highlight: true,
  },
  {
    id: 4,
    title: "About",
    path: "/about",
    icon: Info,
  },
  {
    id: 5,
    title: "Contact",
    path: "/contact",
    icon: Phone,
  },
];

/* ===========================
   PROFILE DROPDOWN
=========================== */

export const PROFILE_MENU = [
  {
    id: 1,
    title: "My Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: 2,
    title: "My Profile",
    path: "/profile",
    icon: UserCircle,
  },
  {
    id: 3,
    title: "Verification",
    path: "/verification",
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

/* ===========================
   AUTH BUTTONS
=========================== */

export const AUTH_LINKS = {
  login: "/login",
  register: "/register",
};

/* ===========================
   LOGO
=========================== */

export const BRAND = {
  name: "HELPO",
  tagline: "Help Is Near You",
  logo: "/src/assets/logos/helpo-logo.png",
};

/* ===========================
   MEGA MENU
=========================== */

export const SERVICE_GROUPS = [
  {
    title: "Technical Services",
    items: [
      "Electrician",
      "AC Mechanic",
      "Plumber",
      "CCTV Technician",
      "Mobile Repair",
    ],
  },
  {
    title: "Transport",
    items: [
      "Taxi Driver",
      "Auto Driver",
      "Delivery Boy",
      "Bike Mechanic",
      "Car Mechanic",
    ],
  },
  {
    title: "Home Services",
    items: [
      "Cleaner",
      "House Maid",
      "Cook",
      "Car Washer",
      "Gardener",
    ],
  },
];

/* ===========================
   SEARCH SUGGESTIONS
=========================== */

export const SEARCH_SUGGESTIONS = [
  "Electrician",
  "Plumber",
  "AC Mechanic",
  "Taxi Driver",
  "Cleaner",
  "Car Mechanic",
  "Mobile Repair",
  "Delivery Boy",
];

/* ===========================
   NOTIFICATIONS (Demo)
=========================== */

export const NOTIFICATIONS = [
  {
    id: 1,
    title: "Booking Confirmed",
    message: "Your electrician accepted the request.",
    time: "2 min ago",
  },
  {
    id: 2,
    title: "Worker Arriving",
    message: "Expected arrival in 15 minutes.",
    time: "15 min ago",
  },
  {
    id: 3,
    title: "Payment Successful",
    message: "₹400 payment completed.",
    time: "Today",
  },
];