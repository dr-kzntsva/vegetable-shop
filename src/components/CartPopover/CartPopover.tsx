import {
  Badge,
  Button,
  Divider,
  Group,
  Popover,
  Stack,
  Text,
} from "@mantine/core";
import { IconShoppingCart } from "@tabler/icons-react";
import type { CartItem as CartItemType } from "../../types/cart";
import CartItem from "../CartItem/CartItem";
import EmptyCart from "../EmptyCart/EmptyCart";

interface CartPopoverProps {
  cart: CartItemType[];
  totalQuantity: number;
  totalPrice: number;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

function CartPopover({
  cart,
  totalQuantity,
  totalPrice,
  onUpdateQuantity,
}: CartPopoverProps) {
  return (
    <Popover
      position="bottom-end"
      width={cart.length > 0 ? 360 : 240}
      shadow="md"
      radius="lg"
      offset={12}
      zIndex={200}
    >
      <Popover.Target>
        <Button
          miw={144}
          leftSection={
            totalQuantity > 0 ? (
              <Badge variant="white" size="sm" circle>
                {totalQuantity}
              </Badge>
            ) : null
          }
          rightSection={<IconShoppingCart size={18} />}
        >
          Cart
        </Button>
      </Popover.Target>

      <Popover.Dropdown p="md" style={{ maxWidth: "calc(100vw - 24px)" }}>
        {cart.length === 0 ? (
          <EmptyCart />
        ) : (
          <Stack gap="sm">
            <Stack
              gap="sm"
              style={{
                maxHeight: 320,
                overflowY: "auto",
              }}
            >
              {cart.map((item) => (
                <Stack key={item.id} gap="sm">
                  <CartItem item={item} onUpdateQuantity={onUpdateQuantity} />

                  <Divider />
                </Stack>
              ))}
            </Stack>

            <Group justify="space-between">
              <Text fw={600} size="sm">
                Total
              </Text>

              <Text fw={600} size="sm">
                $ {totalPrice}
              </Text>
            </Group>
          </Stack>
        )}
      </Popover.Dropdown>
    </Popover>
  );
}

export default CartPopover;
