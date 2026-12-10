import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "../../test/render";
import { mockProducts } from "../../test/fixtures";
import ProductCard from "./ProductCard";

const product = mockProducts[0]!;

describe("ProductCard", () => {
  it("displays product information", () => {
    render(<ProductCard product={product} onAddToCart={vi.fn()} />);

    expect(screen.getByText("Broccoli")).toBeInTheDocument();

    expect(screen.getByText("1 Kg")).toBeInTheDocument();

    expect(screen.getByText("$ 120")).toBeInTheDocument();

    expect(screen.getByAltText("Broccoli")).toHaveAttribute(
      "src",
      product.image,
    );

    expect(
      screen.getByRole("button", {
        name: "Add to cart",
      }),
    ).toBeInTheDocument();
  });

  it("changes quantity when plus and minus buttons are clicked", async () => {
    const user = userEvent.setup();

    render(<ProductCard product={product} onAddToCart={vi.fn()} />);

    const quantityInput = screen.getByLabelText("Quantity");

    expect(quantityInput).toHaveDisplayValue("1");

    await user.click(
      screen.getByRole("button", {
        name: "Increase quantity",
      }),
    );

    expect(quantityInput).toHaveDisplayValue("2");

    await user.click(
      screen.getByRole("button", {
        name: "Decrease quantity",
      }),
    );

    expect(quantityInput).toHaveDisplayValue("1");
  });

  it("adds a product with the selected quantity to the cart", async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();

    render(<ProductCard product={product} onAddToCart={onAddToCart} />);

    const plusButton = screen.getByRole("button", {
      name: "Increase quantity",
    });

    await user.click(plusButton);
    await user.click(plusButton);

    await user.click(
      screen.getByRole("button", {
        name: "Add to cart",
      }),
    );

    expect(onAddToCart).toHaveBeenCalledTimes(1);

    expect(onAddToCart).toHaveBeenCalledWith(product, 3);
  });
});
