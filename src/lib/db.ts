import fs from "fs";
import os from "os";
import path from "path";

export interface SavedBuild {
  id: string;
  shareCode: string;
  memory: string;
  storage: string;
  finish: string;
  price: number;
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  memory: string;
  storage: string;
  finish: string;
  totalPrice: number;
  status: "confirmed" | "processing" | "shipped";
  paymentMethod: string;
  createdAt: string;
}

export type FeedbackCategory = "Product Review" | "Feedback" | "General Query";

export interface CustomerFeedback {
  id: string;
  name: string;
  email?: string;
  rating: number;
  category: FeedbackCategory;
  finish?: string;
  title: string;
  message: string;
  helpfulCount: number;
  createdAt: string;
}

interface DatabaseSchema {
  builds: SavedBuild[];
  orders: Order[];
  feedback?: CustomerFeedback[];
}

const DEFAULT_SEED_FEEDBACK: CustomerFeedback[] = [
  {
    id: "fb_seed_1",
    name: "Aarav Sharma",
    rating: 5,
    category: "Product Review",
    finish: "Sky Blue",
    title: "Silent powerhouse that lasts all day",
    message:
      "Upgraded from an M1 Air to the 13-inch M4 in Sky Blue with 24 GB unified memory. Compiling Next.js builds and running local AI workflows without a single fan noise is surreal, and the battery genuinely gets me through two full workdays.",
    helpfulCount: 18,
    createdAt: "2026-11-20T10:30:00.000Z",
  },
  {
    id: "fb_seed_2",
    name: "Maya Lin",
    rating: 5,
    category: "Product Review",
    finish: "Midnight",
    title: "Liquid Retina & Apple Intelligence feel effortless",
    message:
      "The 13.6-inch display is razor sharp even in bright daylight, and Writing Tools + MagSafe 3 fast charging make this the cleanest everyday laptop I have ever owned.",
    helpfulCount: 12,
    createdAt: "2026-11-22T15:45:00.000Z",
  },
  {
    id: "fb_seed_3",
    name: "Daniel Brooks",
    rating: 4,
    category: "Feedback",
    finish: "Starlight",
    title: "Love the interactive configurator",
    message:
      "The 360-degree finish switcher and Apple Pay preview made choosing between Starlight and Silver super easy. Would love to see a 15-inch toggle in the configurator too!",
    helpfulCount: 7,
    createdAt: "2026-11-24T09:15:00.000Z",
  },
];

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "store.json");
const TMP_DB_FILE = path.join(os.tmpdir(), "macbook-air-m4-store.json");

function getActiveDbPath(): string {
  if (fs.existsSync(TMP_DB_FILE)) {
    return TMP_DB_FILE;
  }
  return DB_FILE;
}

function ensureDbFile(): DatabaseSchema {
  const activePath = getActiveDbPath();
  if (!fs.existsSync(activePath)) {
    const initial: DatabaseSchema = {
      builds: [],
      orders: [],
      feedback: DEFAULT_SEED_FEEDBACK,
    };
    saveDb(initial);
    return initial;
  }
  try {
    const content = fs.readFileSync(activePath, "utf-8");
    const parsed: DatabaseSchema = JSON.parse(content);
    if (!Array.isArray(parsed.feedback)) {
      parsed.feedback = DEFAULT_SEED_FEEDBACK;
      saveDb(parsed);
    }
    return parsed;
  } catch {
    const initial: DatabaseSchema = {
      builds: [],
      orders: [],
      feedback: DEFAULT_SEED_FEEDBACK,
    };
    saveDb(initial);
    return initial;
  }
}

function saveDb(data: DatabaseSchema) {
  const payload = JSON.stringify(data, null, 2);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, payload, "utf-8");
  } catch {
    // Fallback to OS temp directory on read-only serverless filesystems (e.g. Vercel)
    fs.writeFileSync(TMP_DB_FILE, payload, "utf-8");
  }
}

// Official SKU Price Engine
export const PRICING_MATRIX = {
  base: 1099,
  memory: {
    "16 GB": 0,
    "24 GB": 200,
    "32 GB": 400,
  } as Record<string, number>,
  storage: {
    "256 GB": -100,
    "512 GB": 0,
    "1 TB": 200,
    "2 TB": 600,
  } as Record<string, number>,
  finishes: ["Sky Blue", "Silver", "Starlight", "Midnight"],
};

export function calculateVerifiedPrice(memory: string, storage: string): number {
  const memPrice = PRICING_MATRIX.memory[memory] ?? 0;
  const ssdPrice = PRICING_MATRIX.storage[storage] ?? 0;
  return PRICING_MATRIX.base + memPrice + ssdPrice;
}

// Database Operations
export async function createSavedBuild(payload: {
  memory: string;
  storage: string;
  finish: string;
}): Promise<SavedBuild> {
  const db = ensureDbFile();
  const shareCode = "MBA-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  const price = calculateVerifiedPrice(payload.memory, payload.storage);

  const newBuild: SavedBuild = {
    id: "bld_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
    shareCode,
    memory: payload.memory,
    storage: payload.storage,
    finish: payload.finish,
    price,
    createdAt: new Date().toISOString(),
  };

  db.builds.unshift(newBuild);
  saveDb(db);
  return newBuild;
}

export async function getSavedBuild(shareCode: string): Promise<SavedBuild | null> {
  const db = ensureDbFile();
  return db.builds.find((b) => b.shareCode.toUpperCase() === shareCode.toUpperCase()) ?? null;
}

export async function createOrder(payload: {
  customerName: string;
  email: string;
  memory: string;
  storage: string;
  finish: string;
  paymentMethod?: string;
}): Promise<Order> {
  const db = ensureDbFile();
  const orderNumber = "W" + Math.floor(100000000 + Math.random() * 900000000);
  const totalPrice = calculateVerifiedPrice(payload.memory, payload.storage);

  const newOrder: Order = {
    id: "ord_" + Date.now(),
    orderNumber,
    customerName: payload.customerName || "Apple Customer",
    email: payload.email,
    memory: payload.memory,
    storage: payload.storage,
    finish: payload.finish,
    totalPrice,
    status: "confirmed",
    paymentMethod: payload.paymentMethod || "Apple Pay",
    createdAt: new Date().toISOString(),
  };

  db.orders.unshift(newOrder);
  saveDb(db);
  return newOrder;
}

export async function getOrder(orderNumber: string): Promise<Order | null> {
  const db = ensureDbFile();
  return db.orders.find((o) => o.orderNumber === orderNumber) ?? null;
}

export async function getFeedbackList(): Promise<CustomerFeedback[]> {
  const db = ensureDbFile();
  return db.feedback ?? [];
}

export async function createFeedback(payload: {
  name: string;
  email?: string;
  rating: number;
  category: FeedbackCategory;
  finish?: string;
  title: string;
  message: string;
}): Promise<CustomerFeedback> {
  const db = ensureDbFile();
  const clampedRating = Math.min(5, Math.max(1, Math.round(payload.rating || 5)));

  const entry: CustomerFeedback = {
    id: "fb_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
    name: payload.name.trim(),
    email: payload.email?.trim() || undefined,
    rating: clampedRating,
    category: payload.category,
    finish: payload.finish?.trim() || undefined,
    title: payload.title.trim(),
    message: payload.message.trim(),
    helpfulCount: 0,
    createdAt: new Date().toISOString(),
  };

  db.feedback = [entry, ...(db.feedback ?? [])];
  saveDb(db);
  return entry;
}

export async function incrementHelpfulFeedback(id: string): Promise<CustomerFeedback | null> {
  const db = ensureDbFile();
  const list = db.feedback ?? [];
  const target = list.find((item) => item.id === id);
  if (!target) return null;
  target.helpfulCount += 1;
  db.feedback = list;
  saveDb(db);
  return target;
}
