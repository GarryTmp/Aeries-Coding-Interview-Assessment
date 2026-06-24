import type { Product, AddToCartResponse } from "@/types";

const PRODUCT: Product = {
  id: "aeries-vital-monitor",
  name: "Aeries Vital Monitor",
  description:
    "TGA-registered health smartwatch with clinical-grade heart rate monitoring, SpO2 tracking, and continuous temperature sensing. Designed in Melbourne for Australian healthcare standards. Features fall detection with emergency alerts, medication reminders, and 7-day battery life. Water-resistant to 50 metres. Syncs seamlessly with the Aeries Health Portal for GP-reviewed health insights and telehealth integration.",
  images: [
    "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=1200&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=1200&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=1200&h=1200&fit=crop",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=1200&fit=crop",
  ],
  skus: [
    { id: "blk-128", color: "Black", size: "128GB", price: 899, stock: 12 },
    { id: "blk-256", color: "Black", size: "256GB", price: 999, stock: 3 },
    { id: "wht-128", color: "White", size: "128GB", price: 899, stock: 0 },
    { id: "wht-256", color: "White", size: "256GB", price: 999, stock: 8 },
  ],
};

export async function getProductDetail(productId: string): Promise<Product> {
  await new Promise((r) => setTimeout(r, 600));
  if (productId !== PRODUCT.id && productId !== "default") {
    throw new Error("Product not found");
  }
  return PRODUCT;
}

export async function addToCart(args: {
  productId: string;
  skuId: string;
  quantity: number;
}): Promise<AddToCartResponse> {
  await new Promise((r) => setTimeout(r, 500));
  if (Math.random() < 0.1) {
    return { success: false, message: "Network error. Please try again." };
  }
  return { success: true, cartCount: args.quantity };
}
