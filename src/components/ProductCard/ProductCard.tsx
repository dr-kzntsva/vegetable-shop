import { useState } from "react";
import {
  Button,
  Card,
  Group,
  Image,
  Stack,
  Text,
  AspectRatio,
} from "@mantine/core";
import { IconShoppingCart } from "@tabler/icons-react";
import type { Product } from "../../types/product";
import QuantityControl from "../QuantityControl/QuantityControl";
import styles from "./ProductCard.module.css";
import type { AddToCartHandler } from "../../types/cart";

interface ProductCardProps {
  product: Product;
  onAddToCart: AddToCartHandler;
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  const [name, weight] = product.name.split(" - ");

  return (
    <Card radius={20} padding="md" className={styles.card}>
      {" "}
      <Stack gap="sm">
        <AspectRatio ratio={1}>
          <Image src={product.image} alt={name} fit="contain" />
        </AspectRatio>
        <Group justify="space-between" gap={4} wrap="nowrap">
          <Group gap={6}>
            <Text size="sm" fw={500}>
              {name}
            </Text>

            <Text size="xs" c="dimmed">
              {weight}
            </Text>
          </Group>

          <QuantityControl value={quantity} onChange={setQuantity} />
        </Group>

        <Group gap="sm" wrap="nowrap">
          <Text fw={600} size="lg">
            $ {product.price}
          </Text>

          <Button
            variant="light"
            flex={1}
            rightSection={<IconShoppingCart size={18} />}
            onClick={() => onAddToCart(product, quantity)}
          >
            Add to cart
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}

export default ProductCard;
