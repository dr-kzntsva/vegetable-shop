import { Stack, Text } from "@mantine/core";
import { IconShoppingCartOff } from "@tabler/icons-react";

function EmptyCart() {
  return (
    <Stack align="center" gap="md" py="xl">
      <IconShoppingCartOff size={80} stroke={0.8} color="#CED4DA" />

      <Text size="sm" c="dimmed">
        Your cart is empty!
      </Text>
    </Stack>
  );
}

export default EmptyCart;
