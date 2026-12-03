import {
  Wifi, Presentation, Coffee, ShieldCheck, Zap, Car, Briefcase, LayoutGrid, Sofa, MapPin, Users, CheckCircle2,
} from "lucide-react";

// Fill these in when the real details are ready; empty values show a visible [placeholder].
export const CONTACT = {
  phone: "+91 93807 09073",
  whatsapp: "+91 73388 87188",
  email: "krishcoworks2026@gmail.com",
  address: "42/17B, Venkatapuram, Ambattur, Chennai, Tamil Nadu 600053",
  mapsLink: "https://www.google.com/maps/place/Krish+Coworks/@13.1191931,80.1523857,17z/data=!4m6!3m5!1s0x3a5263004c90dcb7:0x65740d94b9a0073e!8m2!3d13.1191931!4d80.1523857!16s%2Fg%2F11p1qgfc5f",
  googleReviewUrl: "",
  hours: "Monday – Sunday, 9:30 AM – 6:30 PM",
  area: "Ambattur, Chennai, Tamil Nadu",
};

// Set to "/logo.png" after the official Gold & Black logo is added to /public.
export const LOGO_FULL = "/logo-full.jpg";
export const LOGO_MARK = "/logo-mark.png";

export const show = (value, placeholder) => value || placeholder;
export const telHref = CONTACT.phone ? `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}` : null;
export const waHref = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}` : null;
export const mailHref = CONTACT.email ? `mailto:${CONTACT.email}` : null;
const MAP_QUERY = "Krish Coworks, Ambattur, Chennai";
export const mapsHref =
  CONTACT.mapsLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
export const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&ll=13.1191931,80.1523857&z=17&output=embed`;

const img = (n) => `/images/${n}.jpg`;
export const IMAGES = { hero: img("hero"), why: img("why"), about: img("about"), visit: img("visit") };

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "workspaces", label: "Workspaces" },
  { id: "amenities", label: "Amenities" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact Us" },
];

export const HERO_HIGHLIGHTS = [
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: Presentation, label: "Meeting Rooms" },
  { icon: Coffee, label: "Cafeteria" },
  { icon: ShieldCheck, label: "24/7 Security" },
];

export const SERVICES = ["Private Office", "Dedicated Desk", "Hot Desk", "Virtual Office", "Day Pass", "Meeting Rooms", "Not sure yet"];

export const WORKSPACES = [
  {
    id: "private-office", name: "Private Office", image: img("ws-private"), cta: "Explore Private Offices",
    desc: "Enjoy a dedicated private workspace that offers privacy, comfort, and a professional environment for individuals and teams.",
    features: ["Private working environment", "Professional setup", "Comfortable workspace"],
  },
  {
    id: "dedicated-desk", name: "Dedicated Desk", image: img("ws-dedicated"), cta: "Find Your Dedicated Desk",
    desc: "Get your own reserved desk in a shared professional workspace and enjoy a consistent place to focus on your work.",
    features: ["Your own reserved desk", "Shared professional workspace", "A consistent place to focus"],
  },
  {
    id: "hot-desk", name: "Hot Desk", image: img("ws-hot"), cta: "Explore Hot Desks",
    desc: "Choose a flexible workspace whenever you need a convenient and professional place to work.",
    features: ["Flexible seating", "Work whenever you need", "Professional surroundings"],
  },
  {
    id: "virtual-office", name: "Virtual Office", image: img("ws-virtual"), cta: "Enquire Now",
    desc: "Build a professional business presence without requiring a full-time physical office.",
    features: ["Professional business presence", "No full-time office needed", "Talk to us for the details"],
  },
  {
    id: "day-pass", name: "Day Pass", image: img("ws-daypass"), cta: "Get Your Day Pass",
    desc: "Enjoy a convenient workspace for a day whenever you need a productive environment.",
    features: ["Workspace for a day", "Productive environment", "Come in when you need it"],
  },
  {
    id: "meeting-rooms", name: "Meeting Rooms", image: img("ws-meeting"), cta: "Book a Meeting Room",
    desc: "Meet clients, collaborate with your team, and conduct business discussions in a professional setting.",
    features: ["Client meetings", "Team collaboration", "Professional setting"],
  },
];

export const BENEFITS = [
  { icon: Briefcase, title: "Professional Working Environment", text: "A focused, well-kept setting that lets you work and meet with confidence." },
  { icon: LayoutGrid, title: "Flexible Workspace Options", text: "Private offices, dedicated desks, hot desks, virtual office, day passes and meeting rooms." },
  { icon: Sofa, title: "Comfortable Office Interiors", text: "Interiors arranged to keep long working days comfortable." },
  { icon: MapPin, title: "Convenient Ambattur Location", text: "A professional place to work right here in Ambattur, Chennai." },
  { icon: Users, title: "Spaces for Meetings and Collaboration", text: "Meeting rooms for client discussions, team catch-ups and planning." },
  { icon: CheckCircle2, title: "Essential Workplace Facilities", text: "Wi-Fi, power backup, parking, cafeteria and security in one place." },
];

export const AMENITIES = [
  { icon: Wifi, title: "High-Speed Wi-Fi", text: "Stay connected and work efficiently with reliable internet access." },
  { icon: Zap, title: "Power Backup", text: "Support uninterrupted work during power interruptions." },
  { icon: Car, title: "Parking Facility", text: "Enjoy added convenience with parking facilities." },
  { icon: Presentation, title: "Meeting Rooms", text: "A professional setting for discussions, meetings, and collaboration." },
  { icon: Coffee, title: "Cafeteria", text: "Take a refreshing break in a comfortable space." },
  { icon: ShieldCheck, title: "24/7 Security", text: "Security arrangements designed to support a safer workplace." },
];

export const GALLERY = [
  { src: img("g-interiors"), title: "Office Interiors", span: "col-span-2 row-span-2" },
  { src: img("g-private"), title: "Private Offices", span: "" },
  { src: img("g-workstations"), title: "Workstations", span: "" },
  { src: img("g-meeting"), title: "Meeting Rooms", span: "" },
  { src: img("g-reception"), title: "Reception", span: "" },
  { src: img("g-cafeteria"), title: "Cafeteria", span: "col-span-2" },
  { src: img("g-common"), title: "Common Area", span: "col-span-2" },
];

export const GALLERY_CATEGORIES = GALLERY.map((g) => g.title);
export const GALLERY_SPANS = GALLERY.map((g) => g.span);

export const FAQS = [
  { q: "What is Krish CoWorks?", a: "Krish CoWorks is a coworking space in Ambattur, Chennai, offering workspace options for professionals, freelancers, entrepreneurs, startups and business teams." },
  { q: "Where is Krish CoWorks located?", a: `We are in Ambattur, Chennai, Tamil Nadu. Address: ${show(CONTACT.address, "[Full Address]")}. You can open our location in Google Maps from the Contact section.` },
  { q: "What workspace options are available?", a: "Private Office, Dedicated Desk, Hot Desk, Virtual Office, Day Pass and Meeting Rooms." },
  { q: "Can I book a private office?", a: "Yes, Private Office is one of our workspace options. Send an enquiry or book a visit and our team will help you check availability." },
  { q: "Are meeting rooms available?", a: "Yes. Meeting rooms are available for client meetings, team collaboration and business discussions. Contact us to check availability." },
  { q: "Can I visit the workspace before booking?", a: "Yes. Use the Book a Visit form to request a date and time that suits you. Our team will contact you to confirm your visit." },
  { q: "How can I contact Krish CoWorks?", a: `Call us on ${show(CONTACT.phone, "[Contact Number]")}, message us on WhatsApp, email ${show(CONTACT.email, "[Email Address]")}, or send the enquiry form on this page.` },
];
