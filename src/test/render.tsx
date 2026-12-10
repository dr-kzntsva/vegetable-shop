import { render as rtlRender } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import type { ReactNode } from "react";
import { theme } from "../theme/theme";

export function render(ui: ReactNode) {
  return rtlRender(
    <MantineProvider theme={theme} env="test">
      {ui}
    </MantineProvider>,
  );
}
