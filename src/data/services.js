import {
  Zap,
  Wrench,
  Snowflake,
  Smartphone,
  Camera,
  Car,
  Bike,
  Truck,
  CarTaxiFront,
  Sparkles,
  House,
} from "lucide-react";

export const SERVICES = [
  {
    id: "electrician",
    title: "Electrician",
    slug: "electrician",
    icon: Zap,
    category: "Technical Services",
    startingPrice: 400,
    unit: "Visit",
    rating: 4.9,
    workers: 128,
    available: true,
    featured: true,
    color: "yellow",
    description:
      "Electrical installation, wiring, fan, light, switch board and repair services.",
  },

  {
    id: "plumber",
    title: "Plumber",
    slug: "plumber",
    icon: Wrench,
    category: "Technical Services",
    startingPrice: 350,
    unit: "Visit",
    rating: 4.8,
    workers: 96,
    available: true,
    featured: true,
    color: "blue",
    description:
      "Leak repair, bathroom fittings, pipelines and plumbing maintenance.",
  },

  {
    id: "ac-mechanic",
    title: "AC Mechanic",
    slug: "ac-mechanic",
    icon: Snowflake,
    category: "Technical Services",
    startingPrice: 400,
    unit: "Visit",
    rating: 4.9,
    workers: 84,
    available: true,
    featured: true,
    color: "cyan",
    description:
      "AC installation, servicing, gas filling and repair.",
  },

  {
    id: "mobile-repair",
    title: "Mobile Repair",
    slug: "mobile-repair",
    icon: Smartphone,
    category: "Technical Services",
    startingPrice: 200,
    unit: "Device",
    rating: 4.7,
    workers: 61,
    available: true,
    featured: false,
    color: "violet",
    description:
      "Screen replacement, battery issues, software repair and servicing.",
  },

  {
    id: "cctv",
    title: "CCTV Technician",
    slug: "cctv",
    icon: Camera,
    category: "Technical Services",
    startingPrice: 400,
    unit: "Visit",
    rating: 4.8,
    workers: 42,
    available: true,
    featured: false,
    color: "slate",
    description:
      "CCTV installation, maintenance and surveillance setup.",
  },

  {
    id: "taxi-driver",
    title: "Taxi Driver",
    slug: "taxi-driver",
    icon: CarTaxiFront,
    category: "Transport",
    startingPrice: 200,
    unit: "Trip",
    rating: 4.9,
    workers: 175,
    available: true,
    featured: true,
    color: "green",
    description:
      "Book verified taxi drivers for local and long-distance travel.",
  },

  {
    id: "auto-driver",
    title: "Auto Driver",
    slug: "auto-driver",
    icon: Truck,
    category: "Transport",
    startingPrice: 60,
    unit: "Trip",
    rating: 4.7,
    workers: 214,
    available: true,
    featured: true,
    color: "emerald",
    description:
      "Affordable auto rides for daily transportation.",
  },

  {
    id: "delivery",
    title: "Delivery Boy",
    slug: "delivery",
    icon: Truck,
    category: "Transport",
    startingPrice: 40,
    unit: "Delivery",
    rating: 4.8,
    workers: 156,
    available: true,
    featured: false,
    color: "orange",
    description:
      "Instant local pickup and delivery services.",
  },

  {
    id: "bike-mechanic",
    title: "Bike Mechanic",
    slug: "bike-mechanic",
    icon: Bike,
    category: "Transport",
    startingPrice: 200,
    unit: "Visit",
    rating: 4.8,
    workers: 52,
    available: true,
    featured: false,
    color: "red",
    description:
      "Bike servicing, puncture, engine and maintenance.",
  },

  {
    id: "car-mechanic",
    title: "Car Mechanic",
    slug: "car-mechanic",
    icon: Car,
    category: "Transport",
    startingPrice: 400,
    unit: "Visit",
    rating: 4.9,
    workers: 69,
    available: true,
    featured: true,
    color: "indigo",
    description:
      "Professional doorstep car repair and servicing.",
  },

  {
    id: "car-wash",
    title: "Car Washer",
    slug: "car-wash",
    icon: Sparkles,
    category: "Home Services",
    startingPrice: 350,
    unit: "Wash",
    rating: 4.8,
    workers: 38,
    available: true,
    featured: false,
    color: "sky",
    description:
      "Doorstep premium car wash and detailing.",
  },

  {
    id: "cleaner",
    title: "Cleaner",
    slug: "cleaner",
    icon: House,
    category: "Home Services",
    startingPrice: 350,
    unit: "Visit",
    rating: 4.8,
    workers: 112,
    available: true,
    featured: true,
    color: "teal",
    description:
      "Home, office and apartment cleaning services.",
  },
];

export const FEATURED_SERVICES = SERVICES.filter(
  (service) => service.featured
);

export const SERVICE_CATEGORIES = [
  "Technical Services",
  "Transport",
  "Home Services",
];

export const SERVICE_STATS = {
  totalServices: SERVICES.length,
  verifiedWorkers: 1200,
  cities: 35,
  completedJobs: 25000,
};

export default SERVICES; 