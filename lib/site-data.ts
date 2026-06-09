import {
  BedDouble,
  Camera,
  Car,
  Clock,
  Coffee,
  ConciergeBell,
  HeartHandshake,
  MapPin,
  Mountain,
  Sparkles,
  Trees,
  Utensils,
  Wifi
} from "lucide-react";

export const site = {
  name: "Lake Jungle House Nainital",
  tagline: "Luxury amidst nature, overlooking the beauty of Nainital.",
  phone: "+91 98765 43210",
  email: "reservations@lakejunglehouse.com",
  address: "Near Mall Road, Nainital, Uttarakhand, India",
  bookingUrl: "/contact"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Experiences", href: "/experiences" },
  { label: "Attractions", href: "/attractions" },
  { label: "Contact", href: "/contact" }
];

export const images = {
  hero: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=85",
  lake: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=85",
  room: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1800&q=85",
  dining: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1800&q=85",
  candle: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1600&q=85",
  forest: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=85",
  terrace: "https://images.unsplash.com/photo-1501117716987-c8e1ecb210e2?auto=format&fit=crop&w=1800&q=85",
  culture: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=85"
};

export const highlights = [
  { title: "Free Wi-Fi", description: "High-speed connectivity across guest spaces.", icon: Wifi },
  { title: "Daily Housekeeping", description: "Attentive care for a polished stay.", icon: Sparkles },
  { title: "24-Hour Check-In", description: "Flexible arrivals for mountain itineraries.", icon: Clock },
  { title: "Scenic Nature Views", description: "Forest, ridge, and lake-inspired panoramas.", icon: Mountain },
  { title: "Private Luxury Stay", description: "Boutique rooms designed for quiet comfort.", icon: BedDouble },
  { title: "Personalized Hospitality", description: "Warm hosting with intimate local guidance.", icon: ConciergeBell }
];

export const reasons = [
  { title: "Luxury Accommodation", icon: BedDouble },
  { title: "Peaceful Jungle Setting", icon: Trees },
  { title: "Near Nainital Attractions", icon: MapPin },
  { title: "Fine Dining Experience", icon: Utensils },
  { title: "Personalized Guest Service", icon: HeartHandshake }
];

export const attractions = [
  { title: "The Pahari Store", distance: "350 m", description: "Local crafts, keepsakes, and hill-town essentials.", image: images.culture },
  { title: "B.D. Pandey Female Hospital", distance: "390 m", description: "Nearby landmark and convenient civic reference point.", image: images.lake },
  { title: "Stadium", distance: "480 m", description: "Open town space close to the main Nainital circuit.", image: images.terrace },
  { title: "Gurudwara Shri Singh Sabha", distance: "500 m", description: "A peaceful spiritual stop near the local market area.", image: images.forest },
  { title: "Tibetan Market", distance: "540 m", description: "A lively shopping lane for woollens, street food, and souvenirs.", image: images.culture },
  { title: "Snow View Point", distance: "570 m", description: "A classic viewpoint for Himalayan ridges and clear mountain air.", image: images.forest },
  { title: "Nainital Lake", distance: "750 m", description: "The town's iconic lakefront for boating, walks, and twilight views.", image: images.lake },
  { title: "Naina Devi Temple", distance: "760 m", description: "A revered lakeside temple and cultural landmark.", image: images.terrace },
  { title: "Bara Bazaar", distance: "760 m", description: "Traditional market lanes with everyday local character.", image: images.culture }
];

export const featuredAttractions = [
  attractions[6],
  attractions[5],
  attractions[4],
  attractions[7],
  attractions[8],
  { title: "Mall Road", distance: "800 m", description: "Nainital's most loved promenade for cafes, lake views, and shopping.", image: images.lake }
];

export const experiences = [
  { title: "Nature Walks", description: "Guided and self-paced walks through quiet wooded trails.", icon: Trees },
  { title: "Lake Exploration", description: "Slow mornings by the water and relaxed lakefront evenings.", icon: MapPin },
  { title: "Mall Road Visits", description: "Curated shopping and cafe recommendations close to the retreat.", icon: Coffee },
  { title: "Local Culture", description: "Temples, markets, local food, and hill-town stories.", icon: HeartHandshake },
  { title: "Photography Opportunities", description: "Forest frames, lake reflections, and golden-hour viewpoints.", icon: Camera },
  { title: "Scenic Viewpoints", description: "Easy access to ridge views and mountain air.", icon: Mountain }
];

export const rooms = [
  "Boutique Luxury Room",
  "Nature Views",
  "Premium Interiors",
  "Luxury Bedding",
  "High-Speed Wi-Fi"
];

export const dining = [
  "Signature Dishes",
  "Local Cuisine",
  "International Cuisine",
  "Private Dining Experiences"
];

export const routes = [
  { title: "From Pantnagar Airport", distance: "Approx. 70 km", time: "2-3 hour scenic drive", icon: Car },
  { title: "From Delhi Airport", distance: "Approx. 300 km", time: "7-8 hour drive", icon: Car }
];
