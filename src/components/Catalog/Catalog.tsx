import { useEffect, useState } from "react";
import { Alert, Container, SimpleGrid, Text, Title } from "@mantine/core";
import { getProducts } from "../../api/products";
import type { Product } from "../../types/product";
import ProductList from "../ProductList/ProductList";
import ProductSkeleton from "../ProductSkeleton/ProductSkeleton";
import type { AddToCartHandler } from "../../types/cart";

interface CatalogProps {
  onAddToCart: AddToCartHandler;
}

function Catalog({ onAddToCart }: CatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const data = await getProducts(controller.signal);
        setProducts(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Failed to load products");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  return (
    <Container component="main" size={1280} py={40}>
      <Title order={1} mb="xl">
        Catalog
      </Title>

      {isLoading ? (
        <SimpleGrid
          cols={{ base: 1, xs: 2, md: 3, lg: 4 }}
          spacing="lg"
          aria-label="Loading products"
          aria-busy="true"
        >
          {Array.from({ length: 8 }, (_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </SimpleGrid>
      ) : error ? (
        <Alert color="red">{error}</Alert>
      ) : products.length === 0 ? (
        <Text c="dimmed">No products available</Text>
      ) : (
        <ProductList products={products} onAddToCart={onAddToCart} />
      )}
    </Container>
  );
}

export default Catalog;
