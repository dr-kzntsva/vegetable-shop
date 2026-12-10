import { ActionIcon, Group, NumberInput } from "@mantine/core";
import { IconMinus, IconPlus } from "@tabler/icons-react";

interface QuantityControlProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

function QuantityControl({ value, onChange, min = 1 }: QuantityControlProps) {
  return (
    <Group gap={4} wrap="nowrap">
      <ActionIcon
        variant="filled"
        color="gray.3"
        size={24}
        c="dark"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
      >
        <IconMinus size={16} />
      </ActionIcon>

      <NumberInput
        value={value}
        hideControls
        readOnly
        variant="unstyled"
        size="xs"
        w={36}
        styles={{
          input: { textAlign: "center", padding: 0 },
        }}
        aria-label="Quantity"
      />

      <ActionIcon
        variant="filled"
        color="gray.3"
        size={24}
        c="dark"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        <IconPlus size={16} />
      </ActionIcon>
    </Group>
  );
}

export default QuantityControl;
