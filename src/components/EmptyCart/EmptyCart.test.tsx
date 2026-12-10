import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "../../test/render";
import EmptyCart from "./EmptyCart";

describe("EmptyCart", () => {
  it("displays an empty cart message", () => {
    render(<EmptyCart />);

    expect(screen.getByText("Your cart is empty!")).toBeInTheDocument();
  });
});
