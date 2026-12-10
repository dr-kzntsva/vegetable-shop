import { SimpleGrid } from "@mantine/core";
import type { Product } from "../../types/product";
import type { AddToCartHandler } from "../../types/cart";
import ProductCard from "../ProductCard/ProductCard";

interface ProductListProps {
  products: Product[];
  onAddToCart: AddToCartHandler;
}

function ProductList({ products, onAddToCart }: ProductListProps) {
  return (
    <SimpleGrid cols={{ base: 1, xs: 2, md: 3, lg: 4 }} spacing={24}>
      {" "}
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </SimpleGrid>
  );
}

export default ProductList;
