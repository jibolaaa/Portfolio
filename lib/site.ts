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

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: Slug;
  no: string;
  kind: string;
  title: string;
  year?: string;
  line: string;
  tilt: number;
  note: string;
  summary: string;
  points: string[];
  stack: string[];
  links: ProjectLink[];
  /* wide: spans the full width on laptops. Screens (browser mockups) are shown wide, one per row on phones. */
  gallery: { src: string; alt: string; wide?: boolean; screen?: boolean }[];
};

/* Details come from Ibrahim's CV and his current site. */
export const projects: Project[] = [
  {
    slug: "stride", no: "01", kind: "Online store", title: "STRIDE", year: "2026", tilt: -2.4, note: "Demo store",
    line: "A sneaker store with a Paystack checkout, and the back office the shop runs on.",
    summary: "An online sneaker store with a Paystack checkout, and the back office the shop runs on: staff sell at the till, count stock by size and see the day’s numbers, each with their own access.",
    points: [
      "Built the store and its Paystack checkout; the server sets every price and verifies each payment.",
      "Added the back office the shop runs on: sales at the till, stock by size and the day’s numbers.",
      "Gave staff their own sign-ins with three roles; only the owner sees costs and profit or manages staff.",
      "Each sale runs as one database transaction, so two tills can’t both sell the last pair.",
    ],
    stack: ["Next.js", "PostgreSQL", "Paystack API"],
    links: [
      { label: "Visit the store", href: "https://stride-store-ng.vercel.app" },
      { label: "Try the back office", href: "https://stride-store-ng.vercel.app/office/login" },
      { label: "Code", href: "https://github.com/jibolaaa/stride-store" },
    ],
    gallery: [
      { src: "/img/stride/sale.webp", alt: "The STRIDE store's Sale page: discounted pairs with prices in naira", wide: true, screen: true },
      { src: "/img/stride/signin.webp", alt: "The back office sign-in, with a demo account for each staff role", screen: true },
      { src: "/img/stride/overview.webp", alt: "The owner's overview in the back office: takings, pairs sold, profit and sizes to restock", screen: true },
    ],
  },
  {
    slug: "firesafe", no: "02", kind: "Hardware and app", title: "FireSafe", year: "2026", tilt: 2, note: "Final-year project, graded A",
    line: "A fire and gas alarm that sends warnings to your phone. My final-year project.",
    summary: "A fire and gas alarm. Sensors on an ESP32 sound a buzzer in the room and send readings to a server, which pushes warning, urgent and critical alerts to your phone. My final-year project, built with Imegu Favour, a close friend.",
    points: [
      "Co-built every layer with Favour: ESP32 firmware in C++, a Flask API on Supabase and a React Native app.",
      "Every five seconds the ESP32 reads an MQ-2 gas sensor and a DHT11 temperature sensor, shows the readings on an LCD, and lights an LED or sounds a buzzer when they get dangerous.",
      "The Flask server saves each reading to Supabase and sends a push notification at three levels: warning, urgent and critical.",
      "The app has a live dashboard, an alert history and settings for the alert levels.",
    ],
    stack: ["ESP32", "C++", "Flask", "Supabase", "React Native", "Expo", "TypeScript"],
    links: [{ label: "Ask for a walkthrough", href: "https://wa.me/2348105432993?text=" + encodeURIComponent("Hi Ibrahim, I'd like a walkthrough of FireSafe.") }],
    gallery: [
      { src: "/img/tl/2026-device.webp", alt: "The FireSafe unit: sensors, a fan, a screen and batteries on a wooden board" },
      { src: "/img/tl/2026-proto.webp", alt: "The breadboard prototype in front of a laptop showing the circuit diagram" },
    ],
  },
  {
    slug: "golden-hour", no: "03", kind: "Café website", title: "Golden Hour", tilt: -1.6, note: "Concept site",
    line: "Concept site with a menu, WhatsApp ordering and table booking.",
    summary: "Concept site for a café, with a menu, WhatsApp ordering and table booking.",
    points: [
      "A menu, plus order and table-booking forms that go straight to the café’s WhatsApp.",
      "Plain HTML, CSS and JavaScript, hosted on Netlify.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Visit the site", href: "https://goldenhour-demo.netlify.app" },
      { label: "Code", href: "https://github.com/jibolaaa/golden-hour-demo" },
    ],
    gallery: [
      { src: "photo-1495474472287-4d71bcdd2085", alt: "Coffee, from the Golden Hour site" },
      { src: "photo-1470337458703-46ad1756a187", alt: "Cocktails, from the Golden Hour site" },
    ],
  },
  {
    slug: "terra-house", no: "04", kind: "Hotel website", title: "Terra House", tilt: 2.6, note: "Concept site",
    line: "Concept site with room rates and bookings sent to WhatsApp.",
    summary: "Concept site for a hotel, with room rates and bookings sent to WhatsApp.",
    points: [
      "Room rates, and a booking form that goes straight to the hotel’s WhatsApp.",
      "Plain HTML, CSS and JavaScript, hosted on Netlify.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "Visit the site", href: "https://terrahouse-demo.netlify.app" },
      { label: "Code", href: "https://github.com/jibolaaa/terra-house-demo" },
    ],
    gallery: [
      { src: "photo-1584132967334-10e028bd69f7", alt: "The pool, from the Terra House site" },
      { src: "photo-1590490360182-c33d57733427", alt: "A room, from the Terra House site" },
    ],
  },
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
