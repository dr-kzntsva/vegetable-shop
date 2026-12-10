import { beforeEach, describe, it, expect, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "./test/render";
import { mockProducts } from "./test/fixtures";
import { getProducts } from "./api/products";
import App from "./App";

vi.mock("./api/products", () => ({
  getProducts: vi.fn(),
}));

describe("App", () => {
  beforeEach(() => {
    vi.mocked(getProducts).mockReset();
    vi.mocked(getProducts).mockResolvedValue(mockProducts);
  });

  it("opens and closes an empty cart", async () => {
    const user = userEvent.setup();

    render(<App />);

    await screen.findByText("Broccoli");

    const cartButton = within(screen.getByRole("banner")).getByRole("button", {
      name: /cart/i,
    });

    await user.click(cartButton);

    expect(await screen.findByText("Your cart is empty!")).toBeInTheDocument();

    await user.click(cartButton);

    expect(screen.queryByText("Your cart is empty!")).not.toBeInTheDocument();
  });

  it("adds products and calculates the total price", async () => {
    const user = userEvent.setup();

    render(<App />);

    await screen.findByText("Broccoli");

    const catalog = within(screen.getByRole("main"));

    const plusButtons = catalog.getAllByRole("button", {
      name: "Increase quantity",
    });

    const addButtons = catalog.getAllByRole("button", {
      name: "Add to cart",
    });

    await user.click(plusButtons[0]!);

    // Add two broccoli twice.
    await user.click(addButtons[0]!);
    await user.click(addButtons[0]!);

    // Add one tomato.
    await user.click(addButtons[1]!);

    const cartButton = within(screen.getByRole("banner")).getByRole("button", {
      name: /cart/i,
    });

    expect(cartButton).toHaveTextContent("5");

    await user.click(cartButton);

    const cart = within(await screen.findByRole("dialog"));

    expect(cart.getByText("Broccoli")).toBeInTheDocument();

    expect(cart.getByText("Tomato")).toBeInTheDocument();

    expect(cart.getAllByLabelText("Quantity")).toHaveLength(2);

    expect(cart.getByDisplayValue("4")).toBeInTheDocument();

    expect(cart.getByDisplayValue("1")).toBeInTheDocument();

    expect(cart.getByText("$ 496")).toBeInTheDocument();
  });

  it("updates quantity and removes a product from the cart", async () => {
    const user = userEvent.setup();

    render(<App />);

    await screen.findByText("Broccoli");

    const catalog = within(screen.getByRole("main"));

    await user.click(
      catalog.getAllByRole("button", {
        name: "Add to cart",
      })[0]!,
    );

    const cartButton = within(screen.getByRole("banner")).getByRole("button", {
      name: /cart/i,
    });

    await user.click(cartButton);

    const cart = within(await screen.findByRole("dialog"));

    const plusButton = cart.getByRole("button", {
      name: "Increase quantity",
    });

    const minusButton = cart.getByRole("button", {
      name: "Decrease quantity",
    });

    await user.click(plusButton);

    expect(cart.getByLabelText("Quantity")).toHaveDisplayValue("2");

    expect(cartButton).toHaveTextContent("2");

    await user.click(minusButton);

    expect(cart.getByLabelText("Quantity")).toHaveDisplayValue("1");

    expect(cartButton).toHaveTextContent("1");

    await user.click(minusButton);

    expect(await screen.findByText("Your cart is empty!")).toBeInTheDocument();

    expect(cartButton).toHaveTextContent(/^Cart$/);
  });
});
