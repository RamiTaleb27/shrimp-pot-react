export const steps = [
  {
    num: "01",
    title: "Pick your catch",
    body: "Prawns, mussels, blue crab, lobster tail, octopus, or the mixed pot. Ordered by weight — 500g, 1kg or 2kg.",
  },
  {
    num: "02",
    title: "Pick your sauce",
    body: "House classic, curry, lemon butter or BBQ. Ask for a half-and-half if you can't decide.",
  },
  {
    num: "03",
    title: "Set the heat",
    body: "Mild, medium or fire. The kitchen tosses everything to order — nothing arrives pre-sauced.",
  },
  {
    num: "04",
    title: "It gets poured",
    body: "Straight onto paper, no plates. Gloves and a bib land on the table first — then dinner does.",
  },
];

export const catchItems = [
  {
    icon: "prawn",
    title: "Prawns",
    body: "Gulf prawns, steamed and tossed whole in your sauce of choice.",
  },
  {
    icon: "crab",
    title: "Blue Crab",
    body: "Whole crab, cracked and coated — best ordered with extra napkins.",
  },
  {
    icon: "mussel",
    title: "Mussels",
    body: "Plump and briny, best for soaking up every last bit of sauce.",
  },
  {
    icon: "lobster",
    title: "Lobster Tail",
    body: "The upgrade. Rich, sweet meat that holds its own against the fire sauce.",
  },
  {
    icon: "octopus",
    title: "Octopus",
    body: "Char-kissed and tender, tossed in curry for those who want something different.",
  },
  {
    icon: "mixed",
    title: "Mixed Pot",
    body: "Shrimp, mussels, crab and calamari in one bucket. The table favorite.",
  },
];

export const sauces = [
  {
    name: "House Classic",
    body: "Garlic, chili and butter. The original, and still the most ordered.",
    from: "#F0A48F",
    to: "#F2B6A0",
    blob: "#D8432B",
  },
  {
    name: "Curry",
    body: "Turmeric, curry leaf and coconut. Warm rather than sharp.",
    from: "#F3D48A",
    to: "#E3A72E",
    blob: "#B87A12",
  },
  {
    name: "Lemon Butter",
    body: "Bright, garlicky and zested. The one to get if you're unsure.",
    from: "#F2E7B8",
    to: "#E8D98C",
    blob: "#C9A227",
  },
  {
    name: "BBQ Smoke",
    body: "Deep, sweet and smoky. Especially good on the mixed pot.",
    from: "#C9A98B",
    to: "#A9835F",
    blob: "#5C3A20",
  },
];

export const extras = [
  { name: "Rice", tag: "Side" },
  { name: "Fries", tag: "Side" },
  { name: "Corn on the cob", tag: "Side" },
  { name: "Garlic bread", tag: "Side" },
  { name: "Shrimp sandwich", tag: "On the menu" },
  { name: "Lobster roll", tag: "On the menu" },
  { name: "Crispy calamari", tag: "On the menu" },
  { name: "Seafood soup", tag: "On the menu" },
];

export const reviews = [
  {
    quote:
      "The seafood came out fresh and the sauce actually tasted homemade — we cleaned the whole bucket.",
    who: "Google review, Al Nahyan branch",
  },
  {
    quote:
      "Service was warm from the second we sat down. Staff talked us through sauces and spice levels without rushing.",
    who: "Google review, Al Nahyan branch",
  },
  {
    quote:
      "Great spot for a group — messy, fun, and the mixed pot is easily enough to share.",
    who: "Google review, Al Nahyan branch",
  },
];

export const restaurant = {
  name: "Shrimp Pot — Al Nahyan Branch",
  addressLines: [
    "Golden Tower, Sultan Bin Zayed The First Street",
    "Near Lu Lu Express, Al Nahyan, Abu Dhabi",
  ],
  hours: [
    { days: "Sunday – Friday", time: "12:00 PM – 11:30 PM" },
    { days: "Saturday", time: "12:00 PM – 10:30 PM" },
  ],
  rating: 4.8,
  reviewCount: 362,
  price: "$$ · Moderate",
  cuisine: "Seafood",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=24.4585713,54.3890362&query_place_id=ChIJEba-j5lpXj4RDMH1ev4pzy4",
};
