"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct, variantStock, looks } from "@/data/catalog";
export type Line = {
  id: string;
  size: string;
  color: string;
  qty: number;
  bundle?: string;
};
export const lineKey = (l: Line) =>
  [l.id, l.size, l.color, l.bundle || ""].join(":");
export function totals(lines: Line[]) {
  let subtotal = 0,
    discount = 0;
  const bundles: Record<string, Line[]> = {};
  for (const l of lines) {
    const p = getProduct(l.id);
    if (!p) continue;
    subtotal += p.price * l.qty;
    if (l.bundle) (bundles[l.bundle] ??= []).push(l);
  }
  for (const [name, group] of Object.entries(bundles)) {
    const look = looks.find((entry) => entry.name === name);
    if (!look) continue;
    const completeSets = Math.min(
      ...look.ids.map((id) =>
        group
          .filter((line) => line.id === id)
          .reduce((count, line) => count + line.qty, 0),
      ),
    );
    discount += Math.round(
      look.ids.reduce((sum, id) => sum + getProduct(id).price, 0) *
        completeSets *
        0.1,
    );
  }
  return { subtotal, discount, total: subtotal - discount };
}
type State = {
  lines: Line[];
  wishlist: string[];
  recent: string[];
  add: (items: Line[]) => boolean;
  quantity: (key: string, qty: number) => void;
  remove: (key: string) => void;
  toggleWish: (id: string) => void;
  view: (id: string) => void;
  clear: () => void;
};
export const useStore = create<State>()(
  persist(
    (set, get) => ({
      lines: [],
      wishlist: [],
      recent: [],
      add: (items) => {
        const next = get().lines.map((l) => ({ ...l }));
        for (const item of items) {
          const p = getProduct(item.id);
          if (!p || !Number.isInteger(item.qty) || item.qty < 1) return false;
          const count = next
            .filter(
              (l) =>
                l.id === item.id &&
                l.size === item.size &&
                l.color === item.color,
            )
            .reduce((s, l) => s + l.qty, 0);
          if (count + item.qty > variantStock(p, item.size, item.color))
            return false;
          const existing = next.find((l) => lineKey(l) === lineKey(item));
          if (existing) existing.qty += item.qty;
          else next.push({ ...item });
        }
        set({ lines: next });
        return true;
      },
      quantity: (key, qty) =>
        set((s) => ({
          lines: s.lines.map((l) => {
            if (lineKey(l) !== key) return l;
            const p = getProduct(l.id);
            const others = s.lines
              .filter(
                (x) =>
                  lineKey(x) !== key &&
                  x.id === l.id &&
                  x.size === l.size &&
                  x.color === l.color,
              )
              .reduce((n, x) => n + x.qty, 0);
            return {
              ...l,
              qty: Math.max(
                1,
                Math.min(qty, variantStock(p, l.size, l.color) - others),
              ),
            };
          }),
        })),
      remove: (key) =>
        set((s) => ({ lines: s.lines.filter((l) => lineKey(l) !== key) })),
      toggleWish: (id) =>
        set((s) => ({
          wishlist: s.wishlist.includes(id)
            ? s.wishlist.filter((x) => x !== id)
            : [...s.wishlist, id],
        })),
      view: (id) =>
        set((s) => ({
          recent: [id, ...s.recent.filter((x) => x !== id)].slice(0, 8),
        })),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "form-store-v1",
      partialize: (s) => ({
        lines: s.lines,
        wishlist: s.wishlist,
        recent: s.recent,
      }),
    },
  ),
);
