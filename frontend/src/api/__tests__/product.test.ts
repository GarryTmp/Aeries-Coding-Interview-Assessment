import { describe, it, expect } from "vitest";
import { getProductDetail, addToCart } from "../../api/product";

describe("getProductDetail", () => {
  it("returns a product with correct shape", async () => {
    const product = await getProductDetail("aeries-vital-monitor");

    expect(product.id).toBe("aeries-vital-monitor");
    expect(product.name).toBeDefined();
    expect(product.description).toBeDefined();
    expect(Array.isArray(product.images)).toBe(true);
    expect(product.images.length).toBeGreaterThanOrEqual(4);
    expect(Array.isArray(product.skus)).toBe(true);
  });

  it("returns exactly 4 SKUs", async () => {
    const product = await getProductDetail("aeries-vital-monitor");
    expect(product.skus).toHaveLength(4);
  });

  it("has at least one SKU with stock = 0", async () => {
    const product = await getProductDetail("aeries-vital-monitor");
    const oos = product.skus.filter((s) => s.stock === 0);
    expect(oos.length).toBeGreaterThanOrEqual(1);
  });

  it("throws for unknown product ID", async () => {
    await expect(getProductDetail("nonexistent")).rejects.toThrow(
      "Product not found",
    );
  });
});

describe("addToCart", () => {
  it("returns success with cartCount", async () => {
    // Run multiple times to check the success case (90% prob)
    let succeeded = false;
    for (let i = 0; i < 50; i++) {
      const res = await addToCart({
        productId: "aeries-vital-monitor",
        skuId: "blk-128",
        quantity: 2,
      });
      if (res.success) {
        expect(res.cartCount).toBe(2);
        succeeded = true;
        break;
      }
    }
    expect(succeeded).toBe(true);
  });

  it("can return failure with message", async () => {
    // 10% failure rate — try up to 100 times across parallel calls
    const results = await Promise.all(
      Array.from({ length: 30 }, () =>
        addToCart({ productId: "aeries-vital-monitor", skuId: "blk-128", quantity: 1 }),
      ),
    );
    const failures = results.filter((r) => !r.success);
    expect(failures.length).toBeGreaterThan(0);
    expect(failures[0].message).toBeDefined();
  }, 15000);
});
