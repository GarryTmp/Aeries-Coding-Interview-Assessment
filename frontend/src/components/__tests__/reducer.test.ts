import { describe, it, expect } from "vitest";
import { skuReducer } from "../../lib/reducer";
import type { SkuState, SkuAction } from "../../lib/reducer";

describe("skuReducer", () => {
  const initial: SkuState = { skuId: "blk-128", qty: 1 };

  describe("setSku", () => {
    it("switches SKU and preserves quantity within new stock", () => {
      const action: SkuAction = { type: "setSku", skuId: "blk-256", stock: 10 };
      const next = skuReducer({ skuId: "blk-128", qty: 3 }, action);
      expect(next.skuId).toBe("blk-256");
      expect(next.qty).toBe(3);
    });

    it("clamps quantity when it exceeds new stock", () => {
      const action: SkuAction = { type: "setSku", skuId: "blk-256", stock: 2 };
      const next = skuReducer({ skuId: "blk-128", qty: 5 }, action);
      expect(next.qty).toBe(2);
    });

    it("sets quantity to 1 when new stock is 0", () => {
      const action: SkuAction = { type: "setSku", skuId: "wht-128", stock: 0 };
      const next = skuReducer({ skuId: "blk-128", qty: 5 }, action);
      expect(next.qty).toBe(1);
    });
  });

  describe("setQty", () => {
    it("increases quantity within stock limit", () => {
      const action: SkuAction = { type: "setQty", qty: 3, stock: 10 };
      expect(skuReducer(initial, action).qty).toBe(3);
    });

    it("clamps to 1 as minimum", () => {
      const action: SkuAction = { type: "setQty", qty: 0, stock: 10 };
      expect(skuReducer(initial, action).qty).toBe(1);
    });

    it("clamps negative values to 1", () => {
      const action: SkuAction = { type: "setQty", qty: -5, stock: 10 };
      expect(skuReducer(initial, action).qty).toBe(1);
    });

    it("clamps quantity at stock maximum", () => {
      const action: SkuAction = { type: "setQty", qty: 20, stock: 8 };
      expect(skuReducer(initial, action).qty).toBe(8);
    });

    it("clamps to 1 when stock is 0", () => {
      const action: SkuAction = { type: "setQty", qty: 5, stock: 0 };
      expect(skuReducer(initial, action).qty).toBe(1);
    });
  });
});
