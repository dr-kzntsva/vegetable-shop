import { AspectRatio, Box, Card, Center, Loader, Stack } from "@mantine/core";

function ProductSkeleton() {
  return (
    <Card radius={20} padding="md">
      <Stack gap="sm">
        <AspectRatio ratio={1}>
          <Center bg="#f3f3fa" style={{ borderRadius: 8 }}>
            <Loader type="bars" color="gray.4" size="xs" />
          </Center>
        </AspectRatio>

        <Box h={78} />
      </Stack>
    </Card>
  );
}

export default ProductSkeleton;
