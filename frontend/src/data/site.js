import { Wifi, Users, Coffee, ShieldCheck, Zap, Car, Briefcase, Layers, Sofa, MapPin, Presentation, Settings2 } from "lucide-react";

const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=78`;

export const IMAGES = {
  hero: u("photo-1497366811353-6870744d04b2"),
  about: u("photo-1560662105-57f8ad6ae2d1"),
  visit: u("photo-1631193816258-28b44b21e78b"),
  why: u("photo-1613899531429-9253abb43569"),
};

export const CONTACT = {
  phone: "+91 93807 09073",
  whatsapp: "+91 73388 87188",
  email: "krishcoworks2026@gmail.com",
  address: "42/17B, Venkatapuram, Ambattur, Chennai, Tamil Nadu 600053",
  maps: "https://www.google.com/maps/place/Krish+Coworks/@13.1191931,80.1523857,17z/data=!4m6!3m5!1s0x3a5263004c90dcb7:0x65740d94b9a0073e!8m2!3d13.1191931!4d80.1523857!16s%2Fg%2F11p1qgfc5f",
  mapEmbed: "https://maps.google.com/maps?q=13.1191931,80.1523857&z=16&output=embed",
  hours: "Monday – Sunday, 9:30 AM – 6:30 PM",
};

export const isPlaceholder = (v) => typeof v === "string" && v.startsWith("[");

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "workspaces", label: "Workspaces" },
  { id: "amenities", label: "Amenities" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact Us" },
];

export const SERVICE_OPTIONS = ["Private Office", "Dedicated Desk", "Hot Desk", "Virtual Office", "Day Pass", "Meeting Rooms", "Not sure yet"];

export const HIGHLIGHTS = [
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: Users, label: "Meeting Rooms" },
  { icon: Coffee, label: "Cafeteria" },
  { icon: ShieldCheck, label: "24/7 Security" },
];

export const WORKSPACES = [
  { id: "private-office", title: "Private Office", img: u("photo-1497366754035-f200968a6e72"), desc: "Enjoy a dedicated private workspace that offers privacy, comfort, and a professional environment for individuals and teams.", features: ["Private working environment", "Professional setup", "Comfortable workspace"], cta: "Explore Private Offices", target: "book-visit" },
  { id: "dedicated-desk", title: "Dedicated Desk", img: u("photo-1556761175-4b46a572b786"), desc: "Get your own reserved desk in a shared professional workspace and enjoy a consistent place to focus on your work.", features: ["Your own reserved desk", "Shared professional workspace", "A consistent place to focus"], cta: "Find Your Dedicated Desk", target: "book-visit" },
  { id: "hot-desk", title: "Hot Desk", img: u("photo-1527192491265-7e15c55b1ed2"), desc: "Choose a flexible workspace whenever you need a convenient and professional place to work.", features: ["Flexible seating", "Work when you need to", "Professional surroundings"], cta: "Explore Hot Desks", target: "book-visit" },
  { id: "virtual-office", title: "Virtual Office", img: u("photo-1705909773284-bcbbad9a4023"), desc: "Build a professional business presence without requiring a full-time physical office.", features: ["Professional business presence", "No full-time office needed", "Details shared on enquiry"], cta: "Enquire Now", target: "contact" },
  { id: "day-pass", title: "Day Pass", img: u("photo-1578991624414-276ef23a534f"), desc: "Enjoy a convenient workspace for a day whenever you need a productive environment.", features: ["Single-day workspace", "Productive environment", "Ideal for occasional work"], cta: "Get Your Day Pass", target: "book-visit" },
  { id: "meeting-rooms", title: "Meeting Rooms", img: u("photo-1431540015161-0bf868a2d407"), desc: "Meet clients, collaborate with your team, and conduct business discussions in a professional setting.", features: ["Client meetings", "Team collaboration", "Professional setting"], cta: "Book a Meeting Room", target: "book-visit" },
];

export const BENEFITS = [
  { icon: Briefcase, title: "Professional Working Environment", desc: "A focused, business-ready setting that helps you make a strong impression every day." },
  { icon: Layers, title: "Flexible Workspace Options", desc: "From a single day pass to a private office, choose the format that fits how you work." },
  { icon: Sofa, title: "Comfortable Office Interiors", desc: "Thoughtfully arranged interiors designed for long, comfortable working hours." },
  { icon: MapPin, title: "Convenient Ambattur Location", desc: "Work closer to home and business in Ambattur, Chennai." },
  { icon: Presentation, title: "Spaces for Meetings and Collaboration", desc: "Meet clients and brainstorm with your team in professional meeting spaces." },
  { icon: Settings2, title: "Essential Workplace Facilities", desc: "The everyday facilities you need, so you can simply arrive and get to work." },
];

export const AMENITIES = [
  { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Stay connected and work efficiently with reliable internet access." },
  { icon: Zap, title: "Power Backup", desc: "Support uninterrupted work during power interruptions." },
  { icon: Car, title: "Parking Facility", desc: "Enjoy added convenience with parking facilities." },
  { icon: Users, title: "Meeting Rooms", desc: "A professional setting for discussions, meetings, and collaboration." },
  { icon: Coffee, title: "Cafeteria", desc: "Take a refreshing break in a comfortable space." },
  { icon: ShieldCheck, title: "24/7 Security", desc: "Security arrangements designed to support a safer workplace." },
];

export const GALLERY = [
  { title: "Office Interiors", img: u("photo-1497366811353-6870744d04b2"), span: "lg:col-span-2 lg:row-span-2" },
  { title: "Private Offices", img: u("photo-1628062699790-7c45262b82b4"), span: "" },
  { title: "Workstations", img: u("photo-1531973576160-7125cd663d86"), span: "lg:row-span-2" },
  { title: "Meeting Rooms", img: u("photo-1606836591695-4d58a73eba1e"), span: "" },
  { title: "Reception", img: u("photo-1780146521619-8dcf88e8985d"), span: "lg:col-span-2" },
  { title: "Cafeteria", img: u("photo-1790156591736-42b0440abb9c"), span: "" },
  { title: "Common Area", img: u("photo-1790156590799-3b18a70035ee"), span: "" },
];

export const FAQS = [
  { q: "What is Krish CoWorks?", a: "Krish CoWorks is a coworking space offering workspace options for professionals, freelancers, entrepreneurs, startups and business teams." },
  { q: "Where is Krish CoWorks located?", a: "We are located at 42/17B, Venkatapuram, Ambattur, Chennai, Tamil Nadu 600053." },
  { q: "What workspace options are available?", a: "Private Office, Dedicated Desk, Hot Desk, Virtual Office, Day Pass and Meeting Rooms." },
  { q: "Can I book a private office?", a: "Yes, private offices are one of our workspace options. Send an enquiry or request a visit and our team will share current availability." },
  { q: "Are meeting rooms available?", a: "Yes, meeting rooms are available for client meetings, team collaboration and business discussions." },
  { q: "Can I visit the workspace before booking?", a: "Yes. Use the Book a Visit form to request a visit, and our team will contact you to confirm a suitable time." },
  { q: "How can I contact Krish CoWorks?", a: "Send us an enquiry through the contact form on this page, or use the phone, WhatsApp and email details listed in the Contact section." },
];

export const MARQUEE = ["Work • Connect • Grow", "Private Offices", "Dedicated Desks", "Hot Desks", "Virtual Office", "Day Pass", "Meeting Rooms", "Ambattur, Chennai"];
