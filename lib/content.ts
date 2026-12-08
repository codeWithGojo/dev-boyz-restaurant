/**
 * All editable copy lives here.
 * Prices, social links and house facts are demo values: confirm them before going live.
 */
export const site = {
  name: "Dev Boyz",
  full: "Dev Boyz Restaurant & Event Center",
  city: "Asaba",
  region: "Asaba, Delta State, Nigeria",
};

export const nav = [
  { href: "#kitchens", label: "Kitchens" },
  { href: "#menu", label: "Menu" },
  { href: "#events", label: "Events" },
  { href: "#sunday", label: "Sunday buffet" },
  { href: "#owner", label: "Meet the owner" },
];

/** Replace with the real profile URLs. */
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
];

export const photos = {
  hero: "1579751626657-72bc17010498",
  pizza: "1628840042765-356cda07504e",
  hall: "1519167758481-83f550bb49b3",
  buffet: "1555244162-803834f70033",
};

export const kitchens = [
  {
    id: "asian",
    name: "Asian",
    fire: "Cooked over the wok flame",
    photo: "1563245372-f21724e3856d",
    text: "Traditional recipes and imported ingredients, cooked fast and hot so everything lands at the table still crackling.",
    dishes: ["Steamed dumplings", "Wok noodles", "Tom yum", "Salmon rolls"],
  },
  {
    id: "nigerian",
    name: "Nigerian",
    fire: "Cooked over charcoal",
    photo: "1604329760661-e71dc83f8f26",
    text: "The food Asaba grew up on. Slow soups, smoky rice and skewers turned by hand, with nothing toned down.",
    dishes: ["Egusi and pounded yam", "Smoky jollof", "Charcoal skewers"],
  },
  {
    id: "pizza",
    name: "Italian pizza",
    fire: "Cooked over burning wood",
    photo: "1574071318508-1cdbab80d002",
    text: "Napoli style, straight from the wood oven. Soft in the middle, blistered at the edge, gone in minutes.",
    dishes: ["Margherita", "Pepperoni"],
  },
];

export type Dish = { id: string; name: string; kitchen: string; text: string; price: number; photo: string };

export const dishes: Dish[] = [
  { id: "egusi", name: "Egusi & pounded yam", kitchen: "Nigerian", text: "Melon seed soup thick with greens, beside a smooth mound of yam.", price: 7500, photo: "1604329760661-e71dc83f8f26" },
  { id: "dumplings", name: "Steamed dumplings", kitchen: "Asian", text: "Hand-pleated and brought over in the bamboo basket.", price: 8500, photo: "1563245372-f21724e3856d" },
  { id: "margherita", name: "Margherita", kitchen: "Pizza", text: "Tomato, mozzarella, basil and a properly charred crust.", price: 11000, photo: "1574071318508-1cdbab80d002" },
  { id: "jollof", name: "Smoky jollof", kitchen: "Nigerian", text: "Party-style rice with grilled skewers laid across the top.", price: 8000, photo: "1664992960082-0ea299a9c53e" },
  { id: "noodles", name: "Wok noodles", kitchen: "Asian", text: "Tossed over high flame with vegetables and dark soy.", price: 9000, photo: "1585032226651-759b368d7246" },
  { id: "skewers", name: "Charcoal skewers", kitchen: "Nigerian", text: "Spiced, turned over coals and served with dips.", price: 7000, photo: "1555939594-58d7cb561ad1" },
  { id: "rolls", name: "Salmon rolls", kitchen: "Asian", text: "Vinegared rice, fresh salmon and a little heat.", price: 14000, photo: "1579871494447-9811cf80d66c" },
  { id: "pepperoni", name: "Pepperoni", kitchen: "Pizza", text: "Edge to edge, crisped in the wood oven.", price: 13000, photo: "1628840042765-356cda07504e" },
  { id: "tomyum", name: "Tom yum", kitchen: "Asian", text: "Hot, sour and fragrant with lemongrass and chilli.", price: 9500, photo: "1455619452474-d2be8b1e70cd" },
];

export const marquee = [
  ["Egusi", "Dumplings", "Margherita", "Jollof", "Tom yum", "Pepperoni"],
  ["Pounded yam", "Wok noodles", "Skewers", "Salmon rolls", "Napoli crust", "Sunday buffet"],
];

export const loyaltyTerms = [
  "35 points from qualifying purchases gets you one complimentary buffet.",
  "One buffet can be redeemed per Sunday, however many points you hold.",
  "Redeem in person, dine-in only. Points stay with the account holder.",
  "Points can't be exchanged for cash or other services.",
];

export const owner: { name: string; initials: string; photo: string | null; bio: string[]; facts: [string, string][] } = {
  name: "Imegu Favour",
  initials: "IF",
  // Drop a portrait in /public and set this to e.g. "/owner.jpg"
  photo: null,
  bio: [
    "Imegu Favour is the owner of Dev Boyz, the Asaba house that keeps a wok, a charcoal grill and a wood-fired oven burning under one roof.",
    "One person wants egusi, another wants dumplings, the kids want pizza. At Dev Boyz they all sit at the same table.",
  ],
  facts: [
    ["Role", "Owner"],
    ["House", "Dev Boyz Restaurant & Event Center"],
    ["City", "Asaba, Delta State"],
  ],
};

export const naira = (n: number) => "₦" + n.toLocaleString("en-NG");
