export type Sku = {
  id: string;
  color: "Black" | "White";
  size: "128GB" | "256GB";
  price: number;
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  images: string[];
  skus: Sku[];
};

export type AddToCartResponse =
  | { success: true; cartCount: number }
  | { success: false; message: string };
