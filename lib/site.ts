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

export type Project = {
  slug: Slug;
  no: string;
  kind: string;
  title: string;
  year?: string;
  line: string;
  tilt: number;
};

export const projects: Project[] = [
  { slug: "stride", no: "01", kind: "Online store", title: "STRIDE", year: "2026", line: "A sneaker store with a Paystack checkout, and the back office the shop runs on.", tilt: -2.4 },
  { slug: "firesafe", no: "02", kind: "Hardware and app", title: "FireSafe", year: "2026", line: "A fire and gas alarm that sends warnings to your phone. My final-year project.", tilt: 2 },
  { slug: "golden-hour", no: "03", kind: "Café website", title: "Golden Hour", line: "Concept site with a menu, WhatsApp ordering and table booking.", tilt: -1.6 },
  { slug: "terra-house", no: "04", kind: "Hotel website", title: "Terra House", line: "Concept site with room rates and bookings sent to WhatsApp.", tilt: 2.6 },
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

/* The contact form. */
export const needs = ["Website", "Online store", "Bookings or orders", "Dashboard or staff tool", "Something else"];
export const budgets = ["Under ₦200k", "₦200k to ₦500k", "₦500k to ₦1m", "₦1m and above", "Not sure yet"];
