import { Badge, Group, Text } from "@mantine/core";
import type { CartItem } from "../../types/cart";
import CartPopover from "../CartPopover/CartPopover";
import styles from "./Header.module.css";

interface HeaderProps {
  cart: CartItem[];
  totalQuantity: number;
  totalPrice: number;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

function Header({
  cart,
  totalQuantity,
  totalPrice,
  onUpdateQuantity,
}: HeaderProps) {
  return (
    <header className={styles.header}>
      <Group justify="space-between">
        <Group gap={4}>
          <Text fw={700} size="lg">
            Vegetable
          </Text>

          <Badge size="lg" radius="xl">
            SHOP
          </Badge>
        </Group>

        <CartPopover
          cart={cart}
          totalQuantity={totalQuantity}
          totalPrice={totalPrice}
          onUpdateQuantity={onUpdateQuantity}
        />
      </Group>
    </header>
  );
}

export default Header;
