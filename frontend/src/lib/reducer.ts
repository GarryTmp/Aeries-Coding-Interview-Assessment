export type SkuState = { skuId: string; qty: number };
export type SkuAction =
  | { type: "setSku"; skuId: string; stock: number }
  | { type: "setQty"; qty: number; stock: number };

export function skuReducer(state: SkuState, action: SkuAction): SkuState {
  switch (action.type) {
    case "setSku":
      return { skuId: action.skuId, qty: action.stock === 0 ? 1 : Math.min(state.qty, action.stock) };
    case "setQty":
      return { ...state, qty: Math.max(1, Math.min(action.qty, action.stock || 1)) };
  }
}

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US")}`;
