export const site = {
  name: "Ibrahim Raji",
  fullName: "Raji Ibrahim Ajibola",
  city: "Lagos, Nigeria",
  email: "ajibolaraji2@gmail.com",
  phone: "0810 543 2993",
  whatsapp: "https://wa.me/2348105432993",
  github: "https://github.com/jibolaaa",
  linkedin: "https://www.linkedin.com/in/ibrahim-raji-38ab15380",
  cv: "/Ibrahim-Raji-CV.pdf",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const pageNames: Record<string, string> = {
  "/work": "work",
  "/about": "about",
  "/contact": "contact",
};

export type Slug = "stride" | "firesafe" | "golden-hour" | "terra-house";
export type Group = "sites" | "stores" | "apps";

export type Project = {
  slug: Slug;
  no: string;
  kind: string;
  title: string;
  year?: string;
  line: string;
  tilt: number;
  groups: Group[];
};

export const projects: Project[] = [
  { slug: "stride", no: "01", kind: "Online store", title: "STRIDE", year: "2026", line: "A sneaker store with a Paystack checkout, and the back office the shop runs on.", tilt: -2.4, groups: ["stores", "apps"] },
  { slug: "firesafe", no: "02", kind: "Hardware and app", title: "FireSafe", year: "2026", line: "A fire and gas alarm that sends warnings to your phone. My final-year project.", tilt: 2, groups: ["apps"] },
  { slug: "golden-hour", no: "03", kind: "Café website", title: "Golden Hour", line: "Concept site with a menu, WhatsApp ordering and table booking.", tilt: -1.6, groups: ["sites"] },
  { slug: "terra-house", no: "04", kind: "Hotel website", title: "Terra House", line: "Concept site with room rates and bookings sent to WhatsApp.", tilt: 2.6, groups: ["sites"] },
];

export const services = [
  { no: "01", title: "Quote and enquiry forms", text: "Buyers pick the product, size and quantity, and the request lands in your email and WhatsApp.", ask: "a quote form" },
  { no: "02", title: "Bookings and orders", text: "Tables, rooms, appointments or deliveries, booked on your site and sent straight to you.", ask: "bookings on my site" },
  { no: "03", title: "Online stores", text: "Products, sizes and stock, with a Paystack checkout your customers already trust.", ask: "an online store" },
  { no: "04", title: "Dashboards and staff tools", text: "Sales, stock, quotes or members in one place, with a login for each member of staff.", ask: "a dashboard for my business" },
];

export const waText = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;

/* Photos from Unsplash, the same ones the demo sites use. */
export const unsplash = (id: string, w = 1600) => `https://images.unsplash.com/${id}?fm=jpg&fit=crop&w=${w}&q=75`;

/* Filters for the bubble view of the work. */
export const groups: { id: "all" | Group; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sites", label: "Websites" },
  { id: "stores", label: "Online stores" },
  { id: "apps", label: "Apps and systems" },
];

/* Pictures from each project, for the bubble view. x, y and d are in % of the cluster's width. */
export type Shot = { slug: Slug; src: string; alt: string; pos?: string };
export const shots: Shot[] = [
  { slug: "stride", src: unsplash("photo-1542291026-7eec264c27ff", 1000), alt: "A red running shoe from the STRIDE store" },
  { slug: "golden-hour", src: unsplash("photo-1517248135467-4c7edcad34c4", 800), alt: "The dining room on the Golden Hour site" },
  { slug: "firesafe", src: "/img/firesafe-dashboard.webp", alt: "The FireSafe app showing a gas warning", pos: "50% 12%" },
  { slug: "terra-house", src: unsplash("photo-1584132967334-10e028bd69f7", 800), alt: "The pool on the Terra House site" },
  { slug: "stride", src: unsplash("photo-1595950653106-6c9ebd614d3a", 800), alt: "A pastel court shoe from the STRIDE store" },
  { slug: "golden-hour", src: unsplash("photo-1495474472287-4d71bcdd2085", 800), alt: "Coffee on the Golden Hour site" },
  { slug: "terra-house", src: unsplash("photo-1566073771259-6a8506099945", 800), alt: "The hotel on the Terra House site" },
  { slug: "firesafe", src: "/img/firesafe-lock.webp", alt: "A FireSafe gas warning on a phone lock screen", pos: "50% 80%" },
  { slug: "stride", src: unsplash("photo-1606107557195-0e29a4b5b4aa", 800), alt: "A green knit runner from the STRIDE store" },
  { slug: "terra-house", src: unsplash("photo-1590490360182-c33d57733427", 800), alt: "A room on the Terra House site" },
  { slug: "golden-hour", src: unsplash("photo-1470337458703-46ad1756a187", 800), alt: "Cocktails on the Golden Hour site" },
];

/* The contact form. */
export const needs = ["Website", "Online store", "Bookings or orders", "Dashboard or staff tool", "Something else"];
export const budgets = ["Under ₦200k", "₦200k to ₦500k", "₦500k to ₦1m", "₦1m and above", "Not sure yet"];
