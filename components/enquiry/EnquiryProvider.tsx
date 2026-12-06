"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { EnquiryCartItem, Product, ProductVariant } from "@/types/catalogue";
import {
  buildCartItemKey,
  getEnquiryCartServerSnapshot,
  getEnquiryCartSnapshot,
  subscribeEnquiryCart,
  writeEnquiryCart,
} from "@/lib/enquiry-storage";

interface AddItemOptions {
  product: Product;
  variant?: ProductVariant;
  quantity?: number;
  openDrawer?: boolean;
}

interface EnquiryContextValue {
  items: EnquiryCartItem[];
  totalItems: number;
  uniqueItemCount: number;
  isHydrated: boolean;
  isDrawerOpen: boolean;
  lastAddedItem: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (options: AddItemOptions) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  isInCart: (productId: string, variantId?: string) => boolean;
}

const EnquiryContext = createContext<EnquiryContextValue | undefined>(undefined);

const emptySubscribe = () => () => {};

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeEnquiryCart,
    getEnquiryCartSnapshot,
    getEnquiryCartServerSnapshot
  );

  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState<string | null>(null);

  // Clear toast feedback automatically
  useEffect(() => {
    if (!lastAddedItem) return;
    const timer = window.setTimeout(() => setLastAddedItem(null), 2600);
    return () => window.clearTimeout(timer);
  }, [lastAddedItem]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((prev) => !prev), []);

  const addItem = useCallback(
    ({
      product,
      variant,
      quantity = 1,
      openDrawer: shouldOpen = false,
    }: AddItemOptions) => {
      const safeQty = Math.max(1, Math.floor(quantity));
      const key = buildCartItemKey(product.id, variant?.id);
      const sku = variant ? `${product.sku}-${variant.skuSuffix}` : product.sku;
      const current = getEnquiryCartSnapshot();
      const existingIndex = current.findIndex((item) => item.key === key);

      if (existingIndex >= 0) {
        const next = [...current];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + safeQty,
        };
        writeEnquiryCart(next);
      } else {
        const newItem: EnquiryCartItem = {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          category: product.category,
          sku,
          image: product.images[0] ?? "/images/hero-architecture.webp",
          variantLabel: variant?.label,
          priceLabel: product.priceLabel,
          quantity: safeQty,
          unit: product.unit,
        };
        writeEnquiryCart([...current, newItem]);
      }

      setLastAddedItem(product.name);
      if (shouldOpen) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const current = getEnquiryCartSnapshot();
    if (quantity <= 0) {
      writeEnquiryCart(current.filter((item) => item.key !== key));
      return;
    }
    writeEnquiryCart(
      current.map((item) =>
        item.key === key ? { ...item, quantity: Math.floor(quantity) } : item
      )
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    const current = getEnquiryCartSnapshot();
    writeEnquiryCart(current.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    writeEnquiryCart([]);
  }, []);

  const isInCart = useCallback(
    (productId: string, variantId?: string) => {
      const key = buildCartItemKey(productId, variantId);
      return items.some((item) => item.key === key);
    },
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const uniqueItemCount = items.length;

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items,
      totalItems,
      uniqueItemCount,
      isHydrated,
      isDrawerOpen,
      lastAddedItem,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      isInCart,
    }),
    [
      items,
      totalItems,
      uniqueItemCount,
      isHydrated,
      isDrawerOpen,
      lastAddedItem,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      isInCart,
    ]
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiryCart(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiryCart must be used within an EnquiryProvider");
  }
  return ctx;
}
