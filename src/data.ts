export const MARQUEE =
  "Riso prints from 50 copies · Screen-printed tees from 20 · Free delivery in Glasgow · Recycled paper as standard ·";
export const NAV = [
  ["Print", "#print"],
  ["Colours", "#inks"],
  ["Work", "#work"],
  ["Workshops", "#workshops"],
  ["Studio", "#studio"],
];
export const MAIL = "hello@offsetclub.co.uk";
export const PRODUCTS = [
  ["Zines", "A5 or A6, stapled, up to 48 pages", "£2.10"],
  ["Posters", "A3 or A2, up to four colours", "£1.40"],
  ["Art prints", "Heavyweight 300gsm stock, numbered editions", "£3.50"],
  ["Flyers", "A6, double-sided, two colours", "£0.22"],
  ["T-shirts", "Screen-printed, organic cotton, one to three colours", "£11"],
  ["Tote bags", "Heavy canvas, one or two colours", "£6"],
];
export const INKS = [
  ["Fluoro Pink", "#ff1fa0"],
  ["Medium Blue", "#0073e6"],
  ["Yellow", "#ffe91a"],
  ["Green", "#00a95c"],
  ["Orange", "#ff6c2f"],
  ["Purple", "#765ba7"],
  ["Black", "#1c1f2e"],
  ["Metallic Gold", "#ac936e"],
];
export const STEPS = [
  [
    "Send your files",
    "PDF with each colour on its own layer. Not sure how? We’ll help.",
  ],
  [
    "Pick paper and inks",
    "We post free paper and ink samples if you want to feel them first.",
  ],
  [
    "We print a proof",
    "A photo of the first sheet off the drum before we run the lot.",
  ],
  ["Collect or delivered", "Usually five working days from approval."],
];
export const WORK = [
  "Mogwai tour poster",
  "Glasgow Zine Fest",
  "Wild Oat Bakery menus",
  "Siobhan Reid art print",
  "Barras Market tote",
  "The Hug & Pint gig series",
  "Leith Walk Cycling Club tees",
  "Spit & Sawdust zine #7",
];
export const WORK_H = [260, 190, 230, 280, 200, 250, 180, 240];
export const WORK_ROT = [-2, 1.5, -1, 2, -1.5, 1, -2, 0.5];
export const WORKSHOPS = [
  [
    "Intro to Risograph",
    "Saturday 10 October · 10am – 4pm · £85",
    "Design and print your own two-colour A3 poster. All materials included.",
  ],
  [
    "Make a Zine in a Day",
    "Sunday 25 October · 11am – 5pm · £70",
    "Write, lay out, print and bind a 16-page zine to take home.",
  ],
];
// generated stand-in artwork — replace by passing `src` to <Duo />
export const art = (i: number) => {
  const h = (i * 47 + 300) % 360,
    x = 20 + ((i * 29) % 60),
    y = 20 + ((i * 37) % 60),
    a = (i * 53) % 180;
  return `radial-gradient(circle at ${x}% ${y}%, hsl(${h},95%,62%) 0 26%, transparent 27%), repeating-linear-gradient(${a}deg, hsl(${h + 140},85%,40%) 0 14px, hsl(${h + 190},90%,72%) 14px 30px)`;
};
