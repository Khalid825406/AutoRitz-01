import {
  BatteryCharging,
  CarFront,
  ClipboardCheck,
  Cog,
  Disc,
  Droplet,
  Hammer,
  PaintBucket,
  ScanSearch,
  Settings2,
  Snowflake,
  SprayCan,
  Thermometer,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  /** Closest page for this service (its own page, or its card on /service/). */
  href: string;
  icon: LucideIcon;
}

/**
 * Homepage services, in the order Ritz Auto Care gave. Photos are the workshop's own (from the work gallery,
 * the service pages and the blog), copied to /public/images/services/home/ under the service's name; blur/ holds
 * the small blurred copies used as frosted glass on the phone cards.
 */
export const services: Service[] = [
  {
    id: "01",
    category: "Maintenance",
    title: "Car Service & Maintenance",
    description: "Scheduled servicing that keeps your car reliable and its warranty intact.",
    features: ["Manufacturer schedule", "Multi-point check", "Genuine parts"],
    image: "/images/services/home/service-maintenance-golf-lift.webp",
    href: "/service/",
    icon: Wrench,
  },
  {
    id: "02",
    category: "Engine",
    title: "Engine Repair & Overhauling",
    description: "From misfires and leaks to complete engine rebuilds by experienced technicians.",
    features: ["Full diagnosis", "Rebuild & overhaul", "OEM parts"],
    image: "/images/services/home/engine-overhaul-lift.webp",
    href: "/service/#service-engine-rebuild",
    icon: Cog,
  },
  {
    id: "03",
    category: "Transmission",
    title: "Gearbox & Transmission Repair",
    description: "Smooth shifting again: automatic and manual gearbox repair and servicing.",
    features: ["Shift problems fixed", "Gear oil service", "Automatic & manual"],
    image: "/images/services/home/gearbox-transmission-bench.webp",
    href: "/service/#service-gear-oil-change",
    icon: Settings2,
  },
  {
    id: "04",
    category: "AC",
    title: "Car AC Repair & Service",
    description: "Cold air again for the Dubai heat: leak checks, repairs and gas refilling.",
    features: ["Leak detection", "Gas refilling", "Compressor repair"],
    image: "/images/services/home/ac-service-range-rover-tech.webp",
    href: "/service/#service-car-ac-repair-service",
    icon: Snowflake,
  },
  {
    id: "05",
    category: "Brakes",
    title: "Brake Repair & Replacement",
    description: "Safe stopping with new pads, discs and a full brake system check.",
    features: ["Pads & discs", "Brake fluid", "Noise & vibration fixed"],
    image: "/images/services/home/brake-repair-audi-lift.webp",
    href: "/service/#service-brake-pad-change",
    icon: Disc,
  },
  {
    id: "06",
    category: "Suspension",
    title: "Suspension & Steering Repair",
    description: "A smooth, straight drive: shocks, bushes, steering racks and alignment.",
    features: ["Shock absorbers", "Steering rack", "Wheel alignment"],
    image: "/images/services/home/suspension-steering-repair.webp",
    href: "/service/#service-suspension-repair",
    icon: CarFront,
  },
  {
    id: "07",
    category: "Diagnostics",
    title: "Computer Diagnostics",
    description: "Brand-level scan tools find the real fault behind every warning light.",
    features: ["Full system scan", "Warning lights", "Clear report"],
    image: "/images/services/home/computer-diagnostics-autel-amg.webp",
    href: "/service/#service-car-electronic-equipment-programing",
    icon: ScanSearch,
  },
  {
    id: "08",
    category: "Electrical",
    title: "Car Electrical Repair",
    description: "Wiring, lights, starters, alternators and every electrical fault in between.",
    features: ["Wiring faults", "Starter & alternator", "Lights & sensors"],
    image: "/images/services/home/electrical-repair-work.webp",
    href: "/service/#service-car-electric-repair",
    icon: Zap,
  },
  {
    id: "09",
    category: "Oil change",
    title: "Oil & Filter Change",
    description: "The right engine oil and a new filter to protect your engine.",
    features: ["Quality engine oil", "New oil filter", "Fluid top-up"],
    image: "/images/services/home/oil-filter-change-cayenne.webp",
    href: "/service/#service-car-oil-change",
    icon: Droplet,
  },
  {
    id: "10",
    category: "Cooling",
    title: "Cooling System & Radiator Repair",
    description: "Stop overheating: radiators, coolant leaks, water pumps and fans.",
    features: ["Radiator repair", "Coolant leaks", "Overheating fixed"],
    image: "/images/services/home/cooling-system-radiator-repair.webp",
    href: "/service/",
    icon: Thermometer,
  },
  {
    id: "11",
    category: "Battery",
    title: "Battery Replacement & Coding",
    description: "Tested, fitted and coded to your car, so its electronics work as they should.",
    features: ["Battery testing", "Fit & coding", "Quality batteries"],
    image: "/images/services/home/battery-replacement-coding.webp",
    href: "/service/car-battery-replacement/",
    icon: BatteryCharging,
  },
  {
    id: "12",
    category: "Paint",
    title: "Car Denting & Painting",
    description: "Dents and scratches removed, paint colour-matched in our paint booth.",
    features: ["Dent removal", "Colour matching", "Paint booth finish"],
    image: "/images/services/home/denting-painting-spray-booth.webp",
    href: "/service/#service-car-denting-painting",
    icon: PaintBucket,
  },
  {
    id: "13",
    category: "Body repair",
    title: "Accident & Body Repair",
    description: "Accident damage repaired and your car brought back to its original shape.",
    features: ["Body & frame repair", "Panel replacement", "Paint & finish"],
    image: "/images/services/home/accident-body-bmw-bumper.webp",
    href: "/service/#service-car-denting-painting",
    icon: Hammer,
  },
  {
    id: "14",
    category: "Detailing",
    title: "Car Detailing & Polishing",
    description: "Deep wash, polish and protection for a showroom shine inside and out.",
    features: ["Foam wash", "Machine polish", "Interior cleaning"],
    image: "/images/services/home/detailing-polishing-gle.webp",
    href: "/service/#service-car-polishing-detailing",
    icon: SprayCan,
  },
  {
    id: "15",
    category: "Inspection",
    title: "360° Vehicle Inspection",
    description: "A complete check of your car, from engine to electronics.",
    features: ["Engine & fluids", "Brakes & tyres", "Electronics check"],
    image: "/images/services/home/inspection-360-tiguan-lift.webp",
    href: "/complimentary-vehicle-inspection/",
    icon: ClipboardCheck,
  },
];

/** Services on the homepage (all of them). */
export const homeServices = services;
