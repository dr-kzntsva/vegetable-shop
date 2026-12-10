import { Group, Image, Stack, Text } from "@mantine/core";
import type { CartItem as CartItemType } from "../../types/cart";
import QuantityControl from "../QuantityControl/QuantityControl";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

function CartItem({ item, onUpdateQuantity }: CartItemProps) {
  const [name, weight] = item.name.split(" - ");

  return (
    <Group gap="sm" wrap="nowrap">
      <Image src={item.image} alt={name} w={50} h={50} fit="contain" />

      <Stack gap={4} flex={1}>
        <Group gap={6}>
          <Text size="sm" fw={500}>
            {name}
          </Text>

          <Text size="xs" c="dimmed">
            {weight}
          </Text>
        </Group>

        <Group justify="space-between" gap={4} wrap="nowrap">
          <Text fw={600}>$ {item.price * item.quantity}</Text>

          <QuantityControl
            value={item.quantity}
            min={0}
            onChange={(quantity) => onUpdateQuantity(item.id, quantity)}
          />
        </Group>
      </Stack>
    </Group>
  );
}

export default CartItem;
