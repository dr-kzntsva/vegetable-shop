import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "../../test/render";
import QuantityControl from "./QuantityControl";

describe("QuantityControl", () => {
  it("calls onChange with an increased value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<QuantityControl value={1} onChange={onChange} />);

    await user.click(
      screen.getByRole("button", {
        name: "Increase quantity",
      }),
    );

    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("calls onChange with a decreased value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<QuantityControl value={3} onChange={onChange} />);

    await user.click(
      screen.getByRole("button", {
        name: "Decrease quantity",
      }),
    );

    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("disables the minus button at minimum quantity", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<QuantityControl value={1} onChange={onChange} />);

    const minusButton = screen.getByRole("button", {
      name: "Decrease quantity",
    });

    expect(minusButton).toBeDisabled();

    await user.click(minusButton);

    expect(onChange).not.toHaveBeenCalled();
  });

  it("allows decreasing quantity to zero when min is zero", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<QuantityControl value={1} onChange={onChange} min={0} />);

    await user.click(
      screen.getByRole("button", {
        name: "Decrease quantity",
      }),
    );

    expect(onChange).toHaveBeenCalledWith(0);
  });
});
