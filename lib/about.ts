/* The About page's words. Facts come from Ibrahim's CV and what he has told me; the story grows as he adds more. */
export const about = {
  intro: "I’m Ibrahim, a software engineer in Lagos. I started writing code in 2024, and I’ve been building since.",
  lit: "Since 2024 I’ve built an online store with the back office it runs on, a fire and gas alarm with its own phone app, and websites for local businesses. I like picking the layout and the look, planning how everything fits together underneath, and making something a business owner is proud to show off.",
  goodAt: [
    { t: "Layout and design", d: "Picking the layout and the look, so the page is easy to use and good to look at." },
    { t: "How it fits together", d: "Planning the structure underneath: the data, the payments and who can see what." },
    { t: "Work businesses are proud of", d: "Building things owners are happy to show their customers." },
  ],
  off: "not coding? doom-scrolling, codm, fc. i edit sometimes too.",
  now: "I’m looking for a graduate or junior engineering role, in Lagos or remote, and I build websites and systems for businesses.",
  nysc: "NYSC: awaiting mobilisation",
};

/* Photos and clips for each step. Sizes are the files' own, so the prints keep their shape. */
export type TMedia = { src: string; alt: string; cap: string; w: number; h: number; video?: string };
export type TStep = { year: string; title: string; text: string; media?: TMedia[] };

export const timeline: TStep[] = [
  {
    year: "2024", title: "First lines of code",
    text: "I started with an HTML and CSS course, and spent a whole file just on buttons. Then I began rebuilding designs I liked from Behance, to practise.",
    media: [
      { src: "/img/tl/2024-code.webp", w: 1290, h: 1162, cap: "Learning CSS, July 2024", alt: "CSS for buttons in VS Code, from an HTML and CSS course" },
      { src: "/img/tl/2024-buttons.webp", w: 1290, h: 1119, cap: "“Just for buttons”", alt: "A page with Subscribe, Join and Tweet buttons" },
      { src: "/img/tl/2024-bakery.webp", w: 1290, h: 652, cap: "Rebuilding a Behance design", alt: "A bakery page being rebuilt beside its Behance reference" },
    ],
  },
  {
    year: "2025", title: "SIWES at SIFAX Group",
    text: "Six months of IT support at SIFAX, Tin Can Island, Lagos. I added staff computers to the company domain: I configured the IP address, subnet mask and DNS, set up the admin account, joined the domain, then installed the apps staff needed and signed them in to the company portal. I also repaired computers, ran LAN cables and fixed network problems.",
    media: [
      { src: "/img/tl/2025-rack.webp", w: 1050, h: 1400, cap: "At the network rack, SIFAX", alt: "Ibrahim at an open network rack full of patch cables" },
      { src: "/img/tl/2025-port.webp", video: "/media/sifax-port.mp4", w: 720, h: 1000, cap: "At the port, June 2025", alt: "Ibrahim in a SIFAX high-visibility vest at the container terminal" },
      { src: "/img/tl/2025-tincan.webp", w: 540, h: 920, cap: "Tin Can Island, 2025", alt: "Ibrahim and a colleague smiling outside at Tin Can Island" },
    ],
  },
  {
    year: "2026", title: "FireSafe, graded A",
    text: "My final-year project, built with Imegu Favour, a close friend. An ESP32 reads gas and temperature every five seconds, shows them on a screen and sounds a buzzer when it’s dangerous. A Flask server saves each reading and pushes alerts to our phone app. We made a lot of memories building it.",
    media: [
      { src: "/img/tl/2026-device.webp", w: 1280, h: 960, cap: "The FireSafe unit", alt: "The FireSafe unit: sensors, a fan, a screen and batteries on a wooden board" },
      { src: "/img/tl/2026-test.webp", video: "/media/firesafe-test.mp4", w: 720, h: 900, cap: "Testing the gas sensor with perfume", alt: "Spraying perfume next to the FireSafe box to test the gas sensor" },
      { src: "/img/tl/2026-esp32.webp", w: 1050, h: 1400, cap: "The ESP32 at its heart", alt: "The ESP32 board on a strip board, powered by USB" },
      { src: "/img/tl/2026-diagram.webp", w: 540, h: 535, cap: "Planning the circuit", alt: "Circuit diagram: ESP32, gas sensor, temperature sensor and buzzer on a breadboard" },
      { src: "/img/tl/2026-proto.webp", w: 1280, h: 960, cap: "The breadboard prototype", alt: "The breadboard prototype in front of a laptop showing the circuit diagram" },
    ],
  },
  {
    year: "2026", title: "Graduated from Bowen University",
    text: "B.Sc. Software Engineering, Bowen University, Iwo. Then came sign-out day and thanksgiving.",
    media: [
      { src: "/img/tl/grad-portrait.webp", w: 1120, h: 1400, cap: "Graduation portrait", alt: "Ibrahim in a graduation cap and hood" },
      { src: "/img/tl/grad-suits.webp", w: 1050, h: 1400, cap: "Final year at Bowen", alt: "Five students in suits on the steps of a building" },
      { src: "/img/tl/grad-signout.webp", w: 1400, h: 1050, cap: "Sign-out day", alt: "Friends in shirts covered in signatures on sign-out day" },
      { src: "/img/tl/grad-thanks.webp", w: 1050, h: 1400, cap: "Thanksgiving", alt: "Two friends in green traditional outfits at the thanksgiving" },
    ],
  },
  { year: "Now", title: "Open to work", text: "Looking for a graduate or junior engineering role in Lagos or remote, and building websites and systems for businesses." },
];

export const skills = [
  { k: "Languages", v: "JavaScript, TypeScript, Python, C++, SQL" },
  { k: "Web and mobile", v: "React, Next.js, React Native (Expo), Node.js, Flask" },
  { k: "Data and payments", v: "PostgreSQL, Supabase, Paystack API" },
  { k: "Hardware", v: "ESP32, Arduino, gas and temperature sensors" },
  { k: "IT support", v: "Computer setup and repair, LAN cabling, domain user accounts" },
  { k: "Tools", v: "Git, GitHub, Vercel, Netlify" },
];

export const stackWords = ["Next.js", "React", "TypeScript", "React Native", "PostgreSQL", "Supabase", "Paystack", "Flask", "Python", "ESP32", "C++", "Node.js", "Git", "Vercel"];
