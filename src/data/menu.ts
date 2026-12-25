import pasta from "../assets/pasta.webp";
import zander from "../assets/zander.webp";
import schnitzel from "../assets/schnitzel.webp";
import salat from "../assets/salat.webp";
import suppe from "../assets/suppe.webp";
import pudding from "../assets/pudding.webp";

/** Where a dish sits on the canteen tray. */
export type Slot = "main" | "side" | "dessert";

export type Dish = {
  id: string;
  name: string;
  note: string;
  price: number;
  img: string;
  slot: Slot;
  veg?: boolean;
  /** Portions the kitchen plans to cook. */
  planned: number;
  /** Portions already pre-ordered by other guests. */
  ordered: number;
};

const D = {
  pasta: { name: "Penne Arrabbiata", note: "Mit Oliven und Parmesan, leicht scharf", price: 6.9, img: pasta, slot: "main", veg: true },
  zander: { name: "Zanderfilet", note: "Basilikum-Kartoffeln, Gemüse", price: 8.9, img: zander, slot: "main" },
  schnitzel: { name: "Schnitzel", note: "Kartoffelsalat, Zitrone", price: 7.9, img: schnitzel, slot: "main" },
  salat: { name: "Kürbis-Salat", note: "Ofenkürbis, Feta, Kerne", price: 6.5, img: salat, slot: "main", veg: true },
  suppe: { name: "Tomatensuppe", note: "Mit Brötchen", price: 3.5, img: suppe, slot: "side", veg: true },
  pudding: { name: "Vanillepudding", note: "Mit Beeren", price: 2.2, img: pudding, slot: "dessert", veg: true },
} as const;

const dish = (key: keyof typeof D, day: string, planned: number, ordered: number): Dish => ({
  id: `${day}-${key}`,
  ...D[key],
  slot: D[key].slot as Slot,
  planned,
  ordered,
});

export type Day = { key: string; short: string; date: number; dishes: Dish[] };

/** Open Monday to Thursday, 12:00–13:30 – just like the real Wallkantine. */
export const WEEK: Day[] = [
  { key: "mo", short: "Mo", date: 12, dishes: [dish("pasta", "mo", 50, 44), dish("zander", "mo", 30, 21), dish("schnitzel", "mo", 60, 38), dish("suppe", "mo", 40, 17), dish("pudding", "mo", 45, 20)] },
  { key: "di", short: "Di", date: 13, dishes: [dish("schnitzel", "di", 60, 51), dish("salat", "di", 25, 9), dish("pasta", "di", 40, 12), dish("suppe", "di", 40, 11), dish("pudding", "di", 45, 14)] },
  { key: "mi", short: "Mi", date: 14, dishes: [dish("zander", "mi", 30, 27), dish("salat", "mi", 25, 6), dish("schnitzel", "mi", 50, 22), dish("suppe", "mi", 40, 8), dish("pudding", "mi", 45, 19)] },
  { key: "do", short: "Do", date: 15, dishes: [dish("salat", "do", 30, 25), dish("pasta", "do", 50, 18), dish("zander", "do", 30, 10), dish("suppe", "do", 40, 15), dish("pudding", "do", 45, 23)] },
];

export const SLOTS = ["12:00", "12:15", "12:30", "12:45", "13:00", "13:15", "13:30"];
/** Pickup windows that are already full. */
export const FULL = ["13:00"];

export const left = (d: Dish) => Math.max(0, d.planned - d.ordered);
export const eur = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
