import {
  Activity,
  Award,
  BadgeDollarSign,
  BatteryCharging,
  Calendar,
  Car,
  Check,
  ChevronRight,
  CircleDot,
  Clock,
  Compass,
  Cpu,
  Droplet,
  Gauge,
  Gem,
  HeartHandshake,
  Key,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  Truck,
  Warehouse,
  Waves,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  "activity": Activity,
  "award": Award,
  "badge-dollar-sign": BadgeDollarSign,
  "battery-charging": BatteryCharging,
  "calendar": Calendar,
  "car": Car,
  "check": Check,
  "chevron-right": ChevronRight,
  "circle-dot": CircleDot,
  "clock": Clock,
  "compass": Compass,
  "cpu": Cpu,
  "droplet": Droplet,
  "gauge": Gauge,
  "gem": Gem,
  "heart-handshake": HeartHandshake,
  "key": Key,
  "mail": Mail,
  "map-pin": MapPin,
  "menu": Menu,
  "message-circle": MessageCircle,
  "navigation": Navigation,
  "phone": Phone,
  "quote": Quote,
  "settings": Settings,
  "shield-check": ShieldCheck,
  "sparkles": Sparkles,
  "star": Star,
  "thumbs-up": ThumbsUp,
  "truck": Truck,
  "warehouse": Warehouse,
  "waves": Waves,
  "wrench": Wrench,
  "x": X,
  "zap": Zap,
};

export function Icon({ name, className, size = 24 }: { name: string; className?: string; size?: number }) {
  const C = map[name] ?? Wrench;
  return <C className={className} size={size} aria-hidden />;
}

export function FacebookIcon({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.92 8.44-9.94Z"
        fill="currentColor"
      />
    </svg>
  );
}
