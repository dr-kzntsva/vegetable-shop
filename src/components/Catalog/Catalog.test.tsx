import { beforeEach, describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "../../test/render";
import { mockProducts } from "../../test/fixtures";
import { getProducts } from "../../api/products";
import Catalog from "./Catalog";

vi.mock("../../api/products", () => ({
  getProducts: vi.fn(),
}));

describe("Catalog", () => {
  beforeEach(() => {
    vi.mocked(getProducts).mockReset();
  });

  it("displays loaders while products are loading", () => {
    vi.mocked(getProducts).mockImplementation(
      () =>
        new Promise(() => {
          // Simulate a pending request.
        }),
    );

    render(<Catalog onAddToCart={vi.fn()} />);

    expect(screen.getByLabelText("Loading products")).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: "Add to cart",
      }),
    ).not.toBeInTheDocument();
  });

  it("displays products after successful loading", async () => {
    vi.mocked(getProducts).mockResolvedValue(mockProducts);

    render(<Catalog onAddToCart={vi.fn()} />);

    expect(await screen.findByText("Broccoli")).toBeInTheDocument();

    expect(screen.getByText("Tomato")).toBeInTheDocument();

    expect(
      screen.getAllByRole("button", {
        name: "Add to cart",
      }),
    ).toHaveLength(2);

    expect(screen.queryByLabelText("Loading products")).not.toBeInTheDocument();
  });

  it("displays an error when loading fails", async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error("Network error"));

    render(<Catalog onAddToCart={vi.fn()} />);

    expect(
      await screen.findByText("Failed to load products"),
    ).toBeInTheDocument();

    expect(screen.queryByLabelText("Loading products")).not.toBeInTheDocument();
  });

  it("displays a message when no products are available", async () => {
    vi.mocked(getProducts).mockResolvedValue([]);

    render(<Catalog onAddToCart={vi.fn()} />);

    expect(
      await screen.findByText("No products available"),
    ).toBeInTheDocument();
  });
});
