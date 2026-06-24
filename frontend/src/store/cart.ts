import { create } from "zustand";

type CartState = { count: number; add: (n: number) => void };

export const useCart = create<CartState>((set) => ({
  count: 0,
  add: (n) => set((s) => ({ count: s.count + n })),
}));
