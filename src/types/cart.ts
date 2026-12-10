import type { Product } from "./product";

export interface CartItem extends Product {
  quantity: number;
}

export type AddToCartHandler = (product: Product, quantity: number) => void;
