import malaysia from "@/assets/pkg-malaysia.jpg";
import srilanka from "@/assets/pkg-srilanka.jpg";
import thailand from "@/assets/pkg-thailand.jpg";
import baku from "@/assets/pkg-baku.jpg";
import umrah from "@/assets/pkg-umrah.jpg";
import dubai from "@/assets/pkg-dubai.jpg";

export const WHATSAPP = "https://wa.me/923372015913";
export const PHONE = "0337-2015913";
export const EMAIL = "info@luxusglobal.com.pk";
export const ADDRESS = "Shop No 45, Second Floor, Lavish Mall, Karachi, Pakistan";

export type Package = {
  slug: string;
  title: string;
  category: "International" | "Domestic" | "Group" | "Hajj" | "Umrah" | "Ramzan";
  price: number;
  days: number;
  city: string;
  date: string;
  image: string;
  badge?: "Top" | "Expired";
  summary: string;
};

export const packages: Package[] = [
  {
    slug: "malaysia-thailand-12d",
    title: "Malaysia & Thailand 2-in-1 Special Group Tour",
    category: "Group",
    price: 460000,
    days: 12,
    city: "Karachi",
    date: "12 Mar 2026",
    image: thailand,
    badge: "Top",
    summary: "Twin-country escape across Kuala Lumpur, Langkawi, Bangkok and Phuket with hosted transfers.",
  },
  {
    slug: "sri-lanka-10d",
    title: "Sri Lanka 10-Day Adventure",
    category: "International",
    price: 410000,
    days: 10,
    city: "Karachi",
    date: "04 Apr 2026",
    image: srilanka,
    summary: "Colombo, Kandy tea country and southern beaches — heritage sites, safaris and coastal drives.",
  },
  {
    slug: "malaysia-7d",
    title: "Malaysia 7 Days Adventure Group Tour",
    category: "Group",
    price: 295000,
    days: 7,
    city: "Karachi",
    date: "22 Feb 2026",
    image: malaysia,
    badge: "Top",
    summary: "Kuala Lumpur city tour, Batu Caves, Genting Highlands and a Langkawi island day trip.",
  },
  {
    slug: "baku-heritage",
    title: "Baku Tour — Heritage & Modernity",
    category: "International",
    price: 89999,
    days: 5,
    city: "Karachi",
    date: "15 Feb 2026",
    image: baku,
    summary: "Old city walls to the Flame Towers — a compact, budget-friendly Azerbaijan itinerary.",
  },
  {
    slug: "umrah-ramzan-21d",
    title: "21-Day Ramzan Umrah — Standard",
    category: "Ramzan",
    price: 253000,
    days: 21,
    city: "Karachi",
    date: "20 Feb 2026",
    image: umrah,
    badge: "Top",
    summary: "3-star Makkah & Madinah hotels within walking distance, Ziyarat tours and airport transfers.",
  },
  {
    slug: "umrah-shaban-22d",
    title: "22-Day Shaban & Ramzan Umrah — VIP",
    category: "Umrah",
    price: 279500,
    days: 22,
    city: "Karachi",
    date: "05 Feb 2026",
    image: umrah,
    summary: "4-star haram-view stays, private transport and a dedicated group leader throughout.",
  },
  {
    slug: "dubai-city-break",
    title: "Dubai City Break — 4 Nights",
    category: "International",
    price: 175000,
    days: 5,
    city: "Karachi",
    date: "28 Mar 2026",
    image: dubai,
    summary: "Burj Khalifa, desert safari, dhow cruise and a Global Village evening.",
  },
  {
    slug: "malaysia-expired",
    title: "Winter Malaysia Family Escape",
    category: "International",
    price: 265000,
    days: 6,
    city: "Karachi",
    date: "10 Dec 2025",
    image: malaysia,
    badge: "Expired",
    summary: "Past departure — new dates available on request.",
  },
];

export type Visa = {
  slug: string;
  country: string;
  type: string;
  flag: string;
  iso: string; // ISO 3166-1 alpha-2 (lowercase); "eu" for Schengen
  processing: string;
  startingPrice: number;
};

export const visas: Visa[] = [
  { slug: "australia", country: "Australia", type: "Visitor Visa", flag: "🇦🇺", iso: "au", processing: "20–30 days", startingPrice: 45000 },
  { slug: "azerbaijan", country: "Azerbaijan", type: "E-Visa", flag: "🇦🇿", iso: "az", processing: "3–5 days", startingPrice: 12000 },
  { slug: "bahrain", country: "Bahrain", type: "E-Visa", flag: "🇧🇭", iso: "bh", processing: "5–7 days", startingPrice: 15000 },
  { slug: "cambodia", country: "Cambodia", type: "E-Visa", flag: "🇰🇭", iso: "kh", processing: "5–7 days", startingPrice: 14000 },
  { slug: "canada", country: "Canada", type: "Sticker Visa", flag: "🇨🇦", iso: "ca", processing: "30–60 days", startingPrice: 55000 },
  { slug: "china", country: "China", type: "Sticker Visa", flag: "🇨🇳", iso: "cn", processing: "10–15 days", startingPrice: 30000 },
  { slug: "dubai-30", country: "Dubai", type: "30-Day Visa", flag: "🇦🇪", iso: "ae", processing: "3–5 days", startingPrice: 22000 },
  { slug: "dubai-60", country: "Dubai", type: "60-Day Visa", flag: "🇦🇪", iso: "ae", processing: "3–5 days", startingPrice: 32000 },
  { slug: "dubai-5y", country: "Dubai", type: "5-Year Multiple", flag: "🇦🇪", iso: "ae", processing: "7–10 days", startingPrice: 95000 },
  { slug: "indonesia", country: "Indonesia", type: "Sticker Visa", flag: "🇮🇩", iso: "id", processing: "10–15 days", startingPrice: 20000 },
  { slug: "japan", country: "Japan", type: "Sticker Visa", flag: "🇯🇵", iso: "jp", processing: "10–15 days", startingPrice: 28000 },
  { slug: "malaysia", country: "Malaysia", type: "E-Visa", flag: "🇲🇾", iso: "my", processing: "3–5 days", startingPrice: 12000 },
  { slug: "uk", country: "United Kingdom", type: "Visitor Visa", flag: "🇬🇧", iso: "gb", processing: "15–30 days", startingPrice: 60000 },
  { slug: "usa", country: "United States", type: "B1/B2 Visa", flag: "🇺🇸", iso: "us", processing: "45–90 days", startingPrice: 65000 },
  { slug: "schengen", country: "Europe", type: "Schengen Visa", flag: "🇪🇺", iso: "eu", processing: "15–30 days", startingPrice: 40000 },
];

export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
};

export const posts: Post[] = [
  { slug: "ramadan-umrah-2026", title: "Ramadan Umrah 2026: What to Expect", date: "10 Jan 2026", author: "Luxus Editorial", excerpt: "Everything Pakistani pilgrims should know about pricing, dates and hotel proximity for Ramadan 2026.", image: umrah },
  { slug: "meet-luxus-global", title: "Meet Luxus Global — Your Trusted Travel Partner", date: "02 Jan 2026", author: "Luxus Editorial", excerpt: "An introduction to our team, our services and the promise behind every itinerary.", image: baku },
  { slug: "rajab-shaban-discount", title: "Rajab & Shaban Umrah Discounts Now Open", date: "18 Dec 2025", author: "Luxus Editorial", excerpt: "Special group rates on 14 and 21-day Umrah packages with haram-view options.", image: umrah },
  { slug: "malaysia-thailand-launch", title: "Announcing the Malaysia & Thailand 2-in-1", date: "05 Dec 2025", author: "Luxus Editorial", excerpt: "Twin-country group tours are back — here's why this itinerary sells out every season.", image: thailand },
  { slug: "world-tour-2026", title: "The World Tour 2026 Planning Guide", date: "22 Nov 2025", author: "Luxus Editorial", excerpt: "A month-by-month look at the best destinations to book from Karachi in 2026.", image: srilanka },
  { slug: "hajj-umrah-guide", title: "The Ultimate Guide to Umrah and Hajj", date: "10 Nov 2025", author: "Luxus Editorial", excerpt: "From documentation to ihram — a practical checklist for first-time pilgrims.", image: umrah },
];

export const testimonials = [
  { name: "Ayesha Rahman", role: "Umrah — Dec 2025", quote: "Every detail was handled — hotel walking distance to Haram, smooth transport, and constant WhatsApp support from Karachi. Truly stress-free.", initials: "AR" },
  { name: "Faisal Iqbal", role: "Malaysia Group Tour", quote: "Best group tour we've done. Guide knew every hidden spot in KL, and Langkawi was pure magic. Booking again for 2026.", initials: "FI" },
  { name: "Nadia Khan", role: "Schengen Visa", quote: "Got my Schengen visa approved on the first try. Their documentation team is meticulous — worth every rupee.", initials: "NK" },
  { name: "Bilal Ahmed", role: "Baku Family Trip", quote: "Excellent value. Custom itinerary for our family of six with airport pickups and Urdu-speaking guide arranged.", initials: "BA" },
];

export type Airline = { name: string; domain: string };
export const airlines: Airline[] = [
  { name: "Air Arabia", domain: "airarabia.com" },
  { name: "Air China", domain: "airchina.com" },
  { name: "airblue", domain: "airblue.com" },
  { name: "Air France", domain: "airfrance.com" },
  { name: "American Airlines", domain: "aa.com" },
  { name: "British Airways", domain: "britishairways.com" },
  { name: "Cathay Pacific", domain: "cathaypacific.com" },
  { name: "China Southern", domain: "csair.com" },
  { name: "Etihad Airways", domain: "etihad.com" },
  { name: "Emirates", domain: "emirates.com" },
  { name: "flydubai", domain: "flydubai.com" },
  { name: "Gulf Air", domain: "gulfair.com" },
  { name: "Japan Airlines", domain: "jal.com" },
  { name: "Kuwait Airways", domain: "kuwaitairways.com" },
  { name: "Malaysia Airlines", domain: "malaysiaairlines.com" },
  { name: "Malindo Air", domain: "batikair.com" },
  { name: "Oman Air", domain: "omanair.com" },
  { name: "Pakistan International Airlines", domain: "piac.com.pk" },
  { name: "Qantas", domain: "qantas.com" },
  { name: "Qatar Airways", domain: "qatarairways.com" },
  { name: "Royal Brunei Airlines", domain: "flyroyalbrunei.com" },
  { name: "KLM Royal Dutch Airlines", domain: "klm.com" },
  { name: "Saudia", domain: "saudia.com" },
  { name: "Shaheen Air", domain: "shaheenair.com" },
  { name: "Singapore Airlines", domain: "singaporeair.com" },
  { name: "SriLankan Airlines", domain: "srilankan.com" },
  { name: "Thai Airways", domain: "thaiairways.com" },
  { name: "Turkish Airlines", domain: "turkishairlines.com" },
];

export const services = [
  { title: "Visas", desc: "Gulf, Asia, Europe, UK, USA & Canada — end-to-end documentation.", icon: "Stamp" },
  { title: "Ticket Booking", desc: "Domestic and international flights on every major carrier.", icon: "Plane" },
  { title: "Hotel Booking", desc: "Worldwide reservations, from boutique stays to five-star chains.", icon: "BedDouble" },
  { title: "Hajj & Umrah", desc: "Economy, Standard and VIP packages with haram-view options.", icon: "MoonStar" },
  { title: "Tours", desc: "Group and custom itineraries across domestic and international routes.", icon: "Map" },
  { title: "Convenience", desc: "One point of contact for the entire journey, start to finish.", icon: "Handshake" },
  { title: "Meeting & Board Rooms", desc: "Corporate venues and travel logistics under one roof.", icon: "Presentation" },
  { title: "Events Management", desc: "Weddings, conferences and destination events, curated end-to-end.", icon: "PartyPopper" },
];

export const whyChooseUs = [
  { title: "Fast & Efficient Service", desc: "Same-day quotes and rapid documentation turnaround.", icon: "Zap" },
  { title: "Value for Money", desc: "Direct supplier relationships mean competitive, honest pricing.", icon: "BadgePercent" },
  { title: "One Point of Contact", desc: "A single consultant owns your booking end-to-end.", icon: "UserRound" },
  { title: "Knowledge & Expertise", desc: "Decades of combined tourism experience on our team.", icon: "GraduationCap" },
  { title: "24-Hour Emergency Support", desc: "Someone is always reachable while you're travelling.", icon: "LifeBuoy" },
];

export function formatPKR(n: number) {
  return "Rs " + n.toLocaleString("en-PK");
}
