import {
  Wifi,
  Waves,
  Dumbbell,
  UtensilsCrossed,
  ParkingCircle,
  Wind,
  Coffee,
  Martini,
  Sparkles,
  PawPrint,
  Briefcase,
  Bell,
  Tv,
  ShieldCheck,
  Plane,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";

export interface Amenity {
  key: string;
  label: string;
  icon: LucideIcon;
}

export const AMENITY_POOL: Amenity[] = [
  { key: "wifi", label: "Free Wi-Fi", icon: Wifi },
  { key: "pool", label: "Swimming Pool", icon: Waves },
  { key: "gym", label: "Fitness Center", icon: Dumbbell },
  { key: "restaurant", label: "On-site Restaurant", icon: UtensilsCrossed },
  { key: "parking", label: "Valet Parking", icon: ParkingCircle },
  { key: "ac", label: "Air Conditioning", icon: Wind },
  { key: "breakfast", label: "Breakfast Included", icon: Coffee },
  { key: "bar", label: "Lounge & Bar", icon: Martini },
  { key: "spa", label: "Spa & Wellness", icon: Sparkles },
  { key: "pets", label: "Pet Friendly", icon: PawPrint },
  { key: "workspace", label: "Business Workspace", icon: Briefcase },
  { key: "roomservice", label: "24h Room Service", icon: Bell },
  { key: "tv", label: "Smart TV", icon: Tv },
  { key: "security", label: "24h Security", icon: ShieldCheck },
  { key: "shuttle", label: "Airport Shuttle", icon: Plane },
  { key: "laundry", label: "Laundry Service", icon: WashingMachine },
];

/** Deterministically derive a set of amenities for a hotel so the same
 * hotel always shows the same amenities across visits (the API has no
 * amenities field). Seeded by hotel id + rating so it still feels varied. */
export function getAmenitiesForHotel(hotelId: number, rating: number): Amenity[] {
  const count = 6 + (hotelId % 4); // 6-9 amenities
  const seed = hotelId * 2654435761 + Math.round(rating * 10);

  let x = seed >>> 0;
  const rand = () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 0xffffffff;
  };

  const pool = [...AMENITY_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, count);
}
