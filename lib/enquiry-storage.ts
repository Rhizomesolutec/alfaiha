import type { EnquiryCartItem } from "@/types/catalogue";

const STORAGE_KEY = "alfaiha_enquiry_cart_v1";
const EMPTY_ITEMS: EnquiryCartItem[] = [];

type Listener = () => void;
const listeners = new Set<Listener>();

let cachedRaw: string | null = null;
let cachedSnapshot: EnquiryCartItem[] = EMPTY_ITEMS;

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

export function subscribeEnquiryCart(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined") {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        listener();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  }

  return () => {
    listeners.delete(listener);
  };
}

export function getEnquiryCartSnapshot(): EnquiryCartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    if (!raw) {
      cachedSnapshot = EMPTY_ITEMS;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedSnapshot = EMPTY_ITEMS;
      return cachedSnapshot;
    }
    cachedSnapshot = parsed.filter(
      (item): item is EnquiryCartItem =>
        typeof item === "object" &&
        item !== null &&
        typeof item.key === "string" &&
        typeof item.productId === "string" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
    return cachedSnapshot;
  } catch {
    cachedSnapshot = EMPTY_ITEMS;
    return cachedSnapshot;
  }
}

export function getEnquiryCartServerSnapshot(): EnquiryCartItem[] {
  return EMPTY_ITEMS;
}

export function writeEnquiryCart(items: EnquiryCartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(items);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedSnapshot = items;
    notifyListeners();
  } catch {
    // Ignore storage quota or private browsing errors gracefully.
  }
}

export function buildCartItemKey(
  productId: string,
  variantId?: string
): string {
  return `${productId}::${variantId ?? "default"}`;
}
